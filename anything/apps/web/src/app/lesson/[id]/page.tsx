'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { lessons } from '@/data/lessons';
import { useTrackEvent, getAttentionIntervention } from '@/lib/cqaf';
import { cqafEventWrapper } from '@/app/core/tracker';
import { Button } from '@/components/ui/button';
import { Brain, ArrowRight, ArrowLeft, Eye } from 'lucide-react';

const IDLE_THRESHOLD_MS = 30_000;
const INTERVENTION_INTERVAL_MS = 10_000;
const INTERVENTION_PROBABILITY = 0.65;

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);
  const trackEvent = useTrackEvent();

  const [session, setSession] = useState<{ id: string; mode: string } | null>(null);
  const [intervention, setIntervention] = useState<{ message: string } | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  // Initialised to 0 — set inside useEffect to avoid SSR mismatch
  const lessonStartRef = useRef<number>(0);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lesson = useMemo(() => lessons.find((l) => l.id === id), [id]);

  // ── Load session + record lesson start time ──────────────────────────────
  useEffect(() => {
    setIsMounted(true);
    lessonStartRef.current = performance.now();
    const stored = localStorage.getItem('cqaf_session');
    if (stored) setSession(JSON.parse(stored));
  }, []);

  // ── lesson_view event (fires once session + lesson are ready) ────────────
  useEffect(() => {
    if (!session || !lesson) return;

    trackEvent.mutate(
      cqafEventWrapper({
        sessionId: session.id,
        mode: session.mode,
        type: 'lesson_view',
        timestamp: 0, // The hook overwrites this with Date.now()
        metadata: { lessonId: lesson.id },
      })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.id, lesson?.id]);

  // ── Idle detection ───────────────────────────────────────────────────────
  useEffect(() => {
    if (!session) return;

    const fireIdleEvent = () => {
      trackEvent.mutate(
        cqafEventWrapper({
          sessionId: session.id,
          mode: session.mode,
          type: 'idle_detected',
          timestamp: 0,
          metadata: { lessonId: id, idleMs: IDLE_THRESHOLD_MS },
        })
      );
    };

    const resetIdleTimer = () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(fireIdleEvent, IDLE_THRESHOLD_MS);
    };

    const events = ['mousemove', 'keydown', 'scroll', 'click', 'touchstart'];
    events.forEach((ev) => window.addEventListener(ev, resetIdleTimer, { passive: true }));
    resetIdleTimer();

    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      events.forEach((ev) => window.removeEventListener(ev, resetIdleTimer));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.id, id]);

  // ── Page Visibility API ──────────────────────────────────────────────────
  useEffect(() => {
    if (!session) return;

    const handleVisibility = () => {
      const type = document.hidden ? 'page_hidden' : 'page_visible';
      trackEvent.mutate(
        cqafEventWrapper({
          sessionId: session.id,
          mode: session.mode,
          type,
          timestamp: 0,
          metadata: { lessonId: id },
        })
      );
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.id, id]);

  // ── CQAF Intervention Loop ───────────────────────────────────────────────
  useEffect(() => {
    if (!session || session.mode !== 'cqaf') return;

    const interval = setInterval(() => {
      if (Math.random() > 1 - INTERVENTION_PROBABILITY) {
        const msg = getAttentionIntervention();
        setIntervention(msg);

        trackEvent.mutate(
          cqafEventWrapper({
            sessionId: session.id,
            mode: session.mode,
            type: 'intervention_shown',
            timestamp: 0,
            metadata: { lessonId: id, message: msg.message },
          })
        );

        setTimeout(() => setIntervention(null), 6000);
      }
    }, INTERVENTION_INTERVAL_MS);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.id, id]);

  if (!isMounted) return null;
  if (!lesson) return <div className="p-12 text-center text-gray-500">Lesson not found.</div>;

  const handleNext = () => {
    if (session) {
      // performance.now() in a click handler is safe (client-side only)
      const timeOnTask = Math.round(performance.now() - lessonStartRef.current);
      trackEvent.mutate(
        cqafEventWrapper({
          sessionId: session.id,
          mode: session.mode,
          type: 'lesson_complete',
          timestamp: 0,
          metadata: { lessonId: lesson.id, timeOnTaskMs: timeOnTask },
        })
      );
    }

    const nextId = id + 1;
    if (nextId > lessons.length) {
      router.push('/quiz');
    } else {
      router.push(`/lesson/${nextId}`);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm">Protocol</span>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 text-sm font-medium">
            Module {lesson.id} of {lessons.length}
          </span>
        </div>
        {session && (
          <div
            className={`border rounded-full px-3 py-1 text-xs inline-flex items-center gap-1.5 ${
              session.mode === 'cqaf'
                ? 'bg-blue-50 border-blue-100 text-blue-700'
                : 'bg-gray-50 border-gray-200 text-gray-600'
            }`}
          >
            <div
              className={`w-1.5 h-1.5 rounded-full ${session.mode === 'cqaf' ? 'bg-blue-500' : 'bg-gray-400'}`}
            />
            {session.mode.toUpperCase()} Mode
          </div>
        )}
      </nav>

      <main className="max-w-3xl mx-auto py-16 px-6">
        {/* CQAF Intervention Banner */}
        {intervention && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8">
            <div className="flex gap-3">
              <Brain className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-blue-900">Cognitive Re-engagement</p>
                <p className="text-sm text-blue-700 mt-0.5">{intervention.message}</p>
              </div>
            </div>
          </div>
        )}

        {/* Progress indicator */}
        <div className="flex gap-1.5 mb-10">
          {lessons.map((l) => (
            <div
              key={l.id}
              className={`h-1 rounded-full transition-all duration-300 ${
                l.id < id ? 'bg-blue-500 w-8' : l.id === id ? 'bg-blue-600 w-12' : 'bg-gray-200 w-8'
              }`}
            />
          ))}
        </div>

        <div className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">
              Module {lesson.id}
            </p>
            <h2 className="text-3xl font-semibold text-gray-900 tracking-tight">{lesson.title}</h2>
          </div>

          <p className="text-lg text-gray-600 leading-relaxed">{lesson.content}</p>

          {/* CQAF: comprehension self-check */}
          {session?.mode === 'cqaf' && (
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Eye className="w-4 h-4 text-gray-500" />
                <p className="text-sm font-medium text-gray-700">Quick Self-Check</p>
              </div>
              <p className="text-sm text-gray-600">
                Before continuing — can you explain the core idea of this module in one sentence?
                Pausing to reflect improves long-term retention.
              </p>
            </div>
          )}

          <div className="pt-10 flex items-center justify-between border-t border-gray-100">
            <Button
              variant="ghost"
              onClick={() => (id > 1 ? router.push(`/lesson/${id - 1}`) : router.push('/'))}
              className="text-gray-400 hover:text-gray-700"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>

            <Button
              onClick={handleNext}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8"
            >
              {id === lessons.length ? 'Proceed to Evaluation' : 'Continue'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

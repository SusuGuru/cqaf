'use client';

import { useEffect, useState, useCallback, useRef, use } from 'react';
import { useRouter } from 'next/navigation';
import {
  courseSections,
  allLessons,
  getLessonBySlug,
  getLessonIndex,
  totalLessons,
} from '@/data/programming';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Lock,
} from 'lucide-react';
import Link from 'next/link';

const sectionBorderColors: Record<string, string> = {
  foundations: 'border-blue-400',
  'control-flow': 'border-violet-400',
  'functions-scope': 'border-green-400',
  'data-structures': 'border-amber-400',
  'object-oriented': 'border-rose-400',
  'reliability-quality': 'border-teal-400',
};

const sectionTextColors: Record<string, string> = {
  foundations: 'text-blue-600',
  'control-flow': 'text-violet-600',
  'functions-scope': 'text-green-600',
  'data-structures': 'text-amber-600',
  'object-oriented': 'text-rose-600',
  'reliability-quality': 'text-teal-600',
};

// ── CQAF constants ──────────────────────────────────────────────────────────
const CQAF_IDLE_SECONDS = 60;
const CQAF_REINFORCEMENT_SECONDS = 120;

const reEngagementMessages = [
  'Still with us? Take a breath and re-read the last paragraph.',
  'You seem idle — try summarising what you just read in one sentence.',
  'Attention check: Can you recall the key term defined in this lesson?',
  "You've been inactive for a while. Scroll back to the top and scan the headings.",
  'Stay focused! Re-read the section on key terms before moving on.',
];

const reinforcementMessages = [
  'Great progress! Before continuing, think: what is the most important idea so far?',
  "Reinforcement checkpoint: Try explaining this lesson's concept in your own words.",
  "You're doing well. Pause and recall the three most important points you've read.",
  'Cognitive check: How does this lesson connect to what you learned previously?',
];

// ── Lesson completion helpers (CQAF only) ──────────────────────────────────
function getCompletedLessons(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem('cqaf_completed_lessons') || '[]');
  } catch {
    return [];
  }
}

function markLessonComplete(lessonId: string) {
  if (typeof window === 'undefined') return;
  const completed = getCompletedLessons();
  if (!completed.includes(lessonId)) {
    localStorage.setItem('cqaf_completed_lessons', JSON.stringify([...completed, lessonId]));
  }
}

function isLessonUnlocked(lessonId: string, currentLessonId: string): boolean {
  const completed = getCompletedLessons();
  if (completed.includes(lessonId) || lessonId === currentLessonId) return true;
  const lessonIdx = getLessonIndex(lessonId);
  const maxCompletedIdx = completed.reduce((max, id) => Math.max(max, getLessonIndex(id)), -1);
  return lessonIdx <= maxCompletedIdx + 1;
}

export default function LessonPage({ params }: { params: Promise<{ topicId: string }> }) {
  const router = useRouter();
  const { topicId } = use(params);
  const [group, setGroup] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [idleModal, setIdleModal] = useState<string | null>(null);
  const [reinforcementModal, setReinforcementModal] = useState<string | null>(null);

  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reinforcementTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idleCountRef = useRef(0);
  const reinforcementCountRef = useRef(0);
  const startTimeRef = useRef<number>(0);

  const lesson = getLessonBySlug(topicId);
  const lessonIndex = getLessonIndex(topicId);
  const progressPct = lesson ? Math.round(((lessonIndex + 1) / totalLessons) * 100) : 0;
  const prevLesson = lessonIndex > 0 ? allLessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < allLessons.length - 1 ? allLessons[lessonIndex + 1] : null;

  const trackEvent = useCallback(
    async (eventType: string, metadata: Record<string, unknown> = {}) => {
      if (typeof window === 'undefined') return;
      const sId = localStorage.getItem('cqaf_session_id');
      const grp = localStorage.getItem('cqaf_group');
      if (!sId) return;
      try {
        await fetch('/api/events', {
          method: 'POST',
          body: JSON.stringify({
            sessionId: sId,
            eventType,
            metadata: { ...metadata, lessonId: topicId, group: grp },
          }),
        });
      } catch (e) {
        console.error('Failed to track event', e);
      }
    },
    [topicId]
  );

  // CQAF: reset idle countdown on any user activity
  const resetIdleTimer = useCallback(
    (isCqaf: boolean) => {
      if (!isCqaf) return;
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => {
        const msg = reEngagementMessages[idleCountRef.current % reEngagementMessages.length];
        idleCountRef.current += 1;
        setIdleModal(msg);
        trackEvent('cqaf_idle_intervention', { message: msg, idleSeconds: CQAF_IDLE_SECONDS });
      }, CQAF_IDLE_SECONDS * 1000);
    },
    [trackEvent]
  );

  // CQAF: schedule periodic reinforcement prompt
  const scheduleReinforcement = useCallback(
    (isCqaf: boolean) => {
      if (!isCqaf) return;
      if (reinforcementTimerRef.current) clearTimeout(reinforcementTimerRef.current);
      reinforcementTimerRef.current = setTimeout(() => {
        const msg =
          reinforcementMessages[reinforcementCountRef.current % reinforcementMessages.length];
        reinforcementCountRef.current += 1;
        setReinforcementModal(msg);
        trackEvent('cqaf_reinforcement_prompt', { message: msg });
      }, CQAF_REINFORCEMENT_SECONDS * 1000);
    },
    [trackEvent]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sId = localStorage.getItem('cqaf_session_id');
    const grp = localStorage.getItem('cqaf_group');
    if (!sId || !grp) {
      router.push('/');
      return;
    }

    setGroup(grp);
    startTimeRef.current = Date.now();
    trackEvent('lesson_view_start');

    const isCqaf = grp === 'cqaf';

    // Hidden heartbeat — both groups, every 30s
    const heartbeat = setInterval(() => {
      const elapsed = Math.round((Date.now() - startTimeRef.current) / 1000);
      trackEvent('lesson_heartbeat', { secondsElapsed: elapsed });
    }, 30000);

    // CQAF-only active tracking
    resetIdleTimer(isCqaf);
    scheduleReinforcement(isCqaf);

    return () => {
      clearInterval(heartbeat);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (reinforcementTimerRef.current) clearTimeout(reinforcementTimerRef.current);
      const timeSpent = Math.round((Date.now() - startTimeRef.current) / 1000);
      trackEvent('lesson_view_end', { timeSpentSeconds: timeSpent });
      markLessonComplete(topicId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId, router]);

  // Reset idle timer on any interaction (CQAF only — no-op for control)
  const handleActivity = useCallback(() => {
    if (group === 'cqaf') resetIdleTimer(true);
  }, [group, resetIdleTimer]);

  const dismissIdleModal = () => {
    setIdleModal(null);
    if (group === 'cqaf') {
      resetIdleTimer(true);
      scheduleReinforcement(true);
    }
    trackEvent('cqaf_idle_dismissed');
  };

  const dismissReinforcementModal = () => {
    setReinforcementModal(null);
    if (group === 'cqaf') {
      resetIdleTimer(true);
      scheduleReinforcement(true);
    }
    trackEvent('cqaf_reinforcement_dismissed');
  };

  if (!lesson || !group) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8f9fb]">
        <div className="text-center">
          <p className="text-gray-500">Lesson not found.</p>
          <Link
            href="/experiment"
            className="mt-4 inline-block text-sm text-blue-600 hover:underline"
          >
            ← Back to course
          </Link>
        </div>
      </div>
    );
  }

  const isCqaf = group === 'cqaf';
  const sectionObj = courseSections.find((s) => s.id === lesson.sectionId);
  const lessonNumberInSection = sectionObj
    ? sectionObj.lessons.findIndex((l) => l.id === lesson.id) + 1
    : 1;

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-5 pb-4 border-b border-gray-100">
        <div
          className={`mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold ${isCqaf ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}
        >
          {isCqaf ? '⚡ CQAF Mode' : '📋 Control Mode'}
        </div>
        <p className="text-xs font-semibold text-gray-700 leading-tight">
          Fundamentals of Programming
        </p>
        <div className="mt-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-gray-400 font-medium">Progress</span>
            <span className="text-[10px] font-bold text-gray-600">{progressPct}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-blue-500 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3">
        {courseSections.map((section) => {
          const borderCls = sectionBorderColors[section.id] ?? 'border-gray-300';
          const textCls = sectionTextColors[section.id] ?? 'text-gray-600';
          return (
            <div key={section.id} className="mb-4">
              <p
                className={`mb-1.5 px-2 text-[9px] font-extrabold tracking-widest uppercase ${textCls}`}
              >
                {section.title}
              </p>
              <ul className="space-y-0.5">
                {section.lessons.map((l) => {
                  const isActive = l.id === topicId;
                  // Control: all links free. CQAF: enforce linear unlock.
                  const unlocked = !isCqaf || isLessonUnlocked(l.id, topicId);
                  return (
                    <li key={l.id}>
                      {unlocked ? (
                        <Link
                          href={`/experiment/${l.id}`}
                          onClick={() => trackEvent('sidebar_lesson_click', { targetLesson: l.id })}
                          className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition ${isActive ? `border-l-2 ${borderCls} bg-blue-50 pl-3 font-semibold text-blue-700` : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'}`}
                        >
                          <ChevronRight
                            size={11}
                            className={isActive ? 'text-blue-500' : 'text-gray-300'}
                          />
                          <span className="leading-tight">{l.title}</span>
                        </Link>
                      ) : (
                        <div className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-gray-300 cursor-not-allowed select-none">
                          <Lock size={10} className="text-gray-200 shrink-0" />
                          <span className="leading-tight truncate">{l.title}</span>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="px-4 py-4 border-t border-gray-100">
        <Link
          href="/experiment/quiz"
          onClick={() => trackEvent('quiz_navigate')}
          className="flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-gray-800 transition"
        >
          <ClipboardList size={13} />
          Take Final Quiz
        </Link>
      </div>
    </div>
  );

  return (
    <div
      className="flex min-h-screen bg-white"
      onMouseMove={handleActivity}
      onKeyDown={handleActivity}
      onClick={handleActivity}
      onScroll={handleActivity}
    >
      {/* ── CQAF: Idle re-engagement modal ── */}
      {idleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-1 text-xs font-bold uppercase tracking-widest text-amber-500">
              Attention Check
            </div>
            <h3 className="mb-2 text-lg font-bold text-gray-900">Stay Focused</h3>
            <p className="mb-5 text-sm text-gray-600">{idleModal}</p>
            <button
              onClick={dismissIdleModal}
              className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition"
            >
              I'm still here — continue reading
            </button>
          </div>
        </div>
      )}

      {/* ── CQAF: Reinforcement checkpoint modal ── */}
      {reinforcementModal && !idleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-1 text-xs font-bold uppercase tracking-widest text-blue-500">
              Reinforcement Prompt
            </div>
            <h3 className="mb-2 text-lg font-bold text-gray-900">Consolidate Your Learning</h3>
            <p className="mb-5 text-sm text-gray-600">{reinforcementModal}</p>
            <button
              onClick={dismissReinforcementModal}
              className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition"
            >
              Got it — continue
            </button>
          </div>
        </div>
      )}

      {/* ── Desktop sidebar ── */}
      <aside
        className="hidden w-64 shrink-0 border-r border-gray-100 bg-white lg:flex lg:flex-col"
        style={{ position: 'sticky', top: 0, height: '100vh', overflowY: 'auto' }}
      >
        {sidebarContent}
      </aside>

      {/* ── Mobile sidebar overlay ── */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 flex w-72 flex-col bg-white shadow-xl">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* ── Main reading area ── */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white/95 px-4 py-3 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-3">
            <button
              className="flex items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <BookOpen size={13} /> Menu
            </button>
            <nav className="hidden items-center gap-1 text-xs text-gray-400 sm:flex">
              <Link href="/experiment" className="hover:text-gray-700">
                Course
              </Link>
              <span>/</span>
              <span
                className={`font-semibold ${sectionTextColors[lesson.sectionId] ?? 'text-gray-600'}`}
              >
                {lesson.sectionTitle}
              </span>
              <span>/</span>
              <span className="font-semibold text-gray-700 truncate max-w-[150px]">
                {lesson.title}
              </span>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-semibold text-gray-500 sm:block">
              ⏱ {lesson.readingTime} min read
            </span>
            {isCqaf && (
              <span className="rounded-full bg-blue-600 px-2.5 py-1 text-[10px] font-bold text-white">
                CQAF Active
              </span>
            )}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-2xl px-5 py-10 sm:px-8 lg:px-10">
            <p className="mb-4 text-[11px] font-extrabold tracking-widest text-gray-400 uppercase">
              {lesson.sectionTitle} · Lesson {lessonNumberInSection} of {sectionObj?.lessons.length}
            </p>
            <h1 className="mb-2 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
              {lesson.title}
            </h1>
            <p className="mb-8 text-base text-gray-500">{lesson.subtitle}</p>
            <hr className="mb-8 border-gray-100" />

            <div className="space-y-5 text-[15px] leading-relaxed text-gray-700">
              {lesson.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {lesson.keyTerms && lesson.keyTerms.length > 0 && (
              <div className="mt-10 rounded-2xl border border-gray-100 bg-gray-50 p-6">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-500">
                  Key Terms
                </h3>
                <ul className="space-y-3">
                  {lesson.keyTerms.map((kt) => (
                    <li key={kt.term} className="flex items-start gap-3">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-blue-400" />
                      <div>
                        <span className="font-semibold text-gray-800">{kt.term}</span>
                        <span className="text-gray-500"> — {kt.definition}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-12 flex items-center justify-between border-t border-gray-100 pt-8">
              {prevLesson ? (
                <Link
                  href={`/experiment/${prevLesson.id}`}
                  onClick={() => trackEvent('lesson_prev', { targetLesson: prevLesson.id })}
                  className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:border-blue-300 hover:text-blue-600"
                >
                  <ArrowLeft size={15} />
                  <span className="hidden sm:block">{prevLesson.title}</span>
                  <span className="sm:hidden">Previous</span>
                </Link>
              ) : (
                <Link
                  href="/experiment"
                  className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:text-blue-600"
                >
                  <ArrowLeft size={15} /> Course Overview
                </Link>
              )}

              {nextLesson ? (
                <Link
                  href={`/experiment/${nextLesson.id}`}
                  onClick={() => {
                    markLessonComplete(topicId);
                    trackEvent('lesson_next', { targetLesson: nextLesson.id });
                  }}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  <span className="hidden sm:block">{nextLesson.title}</span>
                  <span className="sm:hidden">Next</span>
                  <ArrowRight size={15} />
                </Link>
              ) : (
                <Link
                  href="/experiment/quiz"
                  onClick={() => {
                    markLessonComplete(topicId);
                    trackEvent('quiz_navigate_end');
                  }}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
                >
                  Take Quiz <ArrowRight size={15} />
                </Link>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

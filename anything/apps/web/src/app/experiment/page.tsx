'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { courseSections, allLessons } from '@/data/programming';
import { BookOpen, ChevronRight, ClipboardList, Lock } from 'lucide-react';
import Link from 'next/link';

const sectionImages: Record<string, string> = {
  foundations:
    'https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=800&auto=format&fit=crop',
  'control-flow':
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
  'functions-scope':
    'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=800&auto=format&fit=crop',
  'data-structures':
    'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&auto=format&fit=crop',
  'object-oriented':
    'https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?q=80&w=800&auto=format&fit=crop',
  'reliability-quality':
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800&auto=format&fit=crop',
};

const sectionBadgeColors: Record<string, string> = {
  foundations: 'bg-blue-100 text-blue-700',
  'control-flow': 'bg-violet-100 text-violet-700',
  'functions-scope': 'bg-green-100 text-green-700',
  'data-structures': 'bg-amber-100 text-amber-700',
  'object-oriented': 'bg-rose-100 text-rose-700',
  'reliability-quality': 'bg-teal-100 text-teal-700',
};

function getCompletedLessons(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem('cqaf_completed_lessons') || '[]');
  } catch {
    return [];
  }
}

function isUnlocked(lessonId: string, isCqaf: boolean): boolean {
  if (!isCqaf) return true;
  const completed = getCompletedLessons();
  if (completed.includes(lessonId)) return true;
  const idx = allLessons.findIndex((l) => l.id === lessonId);
  const maxCompletedIdx = completed.reduce(
    (max, id) =>
      Math.max(
        max,
        allLessons.findIndex((l) => l.id === id)
      ),
    -1
  );
  // first lesson is always unlocked; next after last completed is also unlocked
  return idx === 0 || idx <= maxCompletedIdx + 1;
}

export default function ExperimentDashboard() {
  const router = useRouter();
  const [group, setGroup] = useState<string | null>(null);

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
            metadata: { ...metadata, page: 'dashboard', group: grp },
          }),
        });
      } catch (e) {
        console.error('Failed to track event', e);
      }
    },
    []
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
    trackEvent('dashboard_view', { group: grp });
  }, [router, trackEvent]);

  if (!group) return null;

  const isCqaf = group === 'cqaf';

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <BookOpen size={16} className="text-white" />
            </div>
            <span className="text-base font-bold text-gray-900">Fundamentals of Programming</span>
          </div>
          <div
            className={`hidden rounded-full px-3 py-1 text-[11px] font-bold sm:block ${isCqaf ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            {isCqaf ? 'CQAF MODE' : 'CONTROL MODE'}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Intro */}
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">Course Overview</h1>
          <p className="mt-1 text-sm text-gray-500">
            Select any topic and click <strong>Read Details</strong> to begin your reading session.
          </p>
        </div>

        {/* Section cards grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courseSections.map((section) => {
            const imgSrc = sectionImages[section.id] ?? sectionImages['foundations'];
            const badgeCls = sectionBadgeColors[section.id] ?? 'bg-gray-100 text-gray-600';
            return (
              <div
                key={section.id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Cover image */}
                <div className="relative h-40 w-full overflow-hidden">
                  <img src={imgSrc} alt={section.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${badgeCls}`}
                  >
                    {section.title}
                  </span>
                </div>

                {/* Lessons list */}
                <div className="p-4">
                  <p className="mb-3 text-xs font-semibold text-gray-400">
                    {section.lessons.length} LESSONS
                  </p>
                  <ul className="space-y-1">
                    {section.lessons.map((lesson) => {
                      const unlocked = isUnlocked(lesson.id, isCqaf);
                      return (
                        <li key={lesson.id}>
                          {unlocked ? (
                            <Link
                              href={`/experiment/${lesson.id}`}
                              onClick={() =>
                                trackEvent('lesson_click', {
                                  lessonId: lesson.id,
                                  section: section.id,
                                })
                              }
                              className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-sm text-gray-700 transition hover:bg-blue-50 hover:text-blue-700"
                            >
                              <span className="flex items-center gap-2">
                                <ChevronRight
                                  size={13}
                                  className="text-gray-300 group-hover:text-blue-400"
                                />
                                {lesson.title}
                              </span>
                              <span className="hidden text-[10px] font-bold text-blue-500 opacity-0 transition group-hover:opacity-100 sm:block">
                                Read Details →
                              </span>
                            </Link>
                          ) : (
                            <div className="flex items-center gap-2 text-gray-400">
                              <Lock size={13} className="text-gray-300" />
                              <span className="text-[10px] font-semibold">{lesson.title}</span>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quiz CTA */}
        <div className="mt-12 rounded-2xl border border-dashed border-gray-300 p-8 text-center">
          <ClipboardList className="mx-auto mb-3 text-gray-300" size={40} />
          <h3 className="mb-1 text-base font-bold text-gray-900">Ready for the assessment?</h3>
          <p className="mx-auto mb-5 max-w-xs text-sm text-gray-500">
            Once you have read through the topics, take the post-study quiz to measure your
            retention.
          </p>
          <button
            onClick={() => {
              trackEvent('quiz_attempt_start');
              router.push('/experiment/quiz');
            }}
            className="rounded-full border border-gray-300 px-6 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-blue-400 hover:text-blue-600"
          >
            Take Final Quiz
          </button>
        </div>
      </main>
    </div>
  );
}

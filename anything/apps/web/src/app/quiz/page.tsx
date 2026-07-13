'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { trackEvent, cqafEventWrapper } from '@/app/core/tracker';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle2, XCircle, ArrowRight, Brain } from 'lucide-react';
import { toast } from 'sonner';

// ─── Question bank (based on the 3 lesson modules) ─────────────────────────

const QUESTIONS = [
  {
    id: 1,
    module: 1,
    text: 'What does CQAF stand for?',
    options: [
      'Cognitive Quality Assurance Framework',
      'Cognitive Quantitative Analysis Framework',
      'Computer Quality Assessment Format',
      'Cognitive Queue Allocation Function',
    ],
    correctIndex: 0,
  },
  {
    id: 2,
    module: 1,
    text: 'According to cognitive load theory, what is the primary limitation of working memory?',
    options: [
      'It can only process visual information',
      'It has a limited capacity',
      'It only stores long-term memories',
      'It processes information sequentially',
    ],
    correctIndex: 1,
  },
  {
    id: 3,
    module: 2,
    text: 'After approximately how many minutes do digital learners typically experience attentional drift?',
    options: ['2–3 minutes', '5–10 minutes', '15–20 minutes', '30–40 minutes'],
    correctIndex: 1,
  },
  {
    id: 4,
    module: 2,
    text: 'How does CQAF detect attentional drift in learners?',
    options: [
      'By monitoring facial expressions via camera',
      'By analysing written responses in real time',
      'By tracking interaction frequency',
      'By measuring physiological signals',
    ],
    correctIndex: 2,
  },
  {
    id: 5,
    module: 3,
    text: 'What is the primary purpose of feedback loops in CQAF-based learning?',
    options: [
      'To penalise off-task behaviour',
      'To slow down content delivery',
      'To improve long-term retention by resetting learner focus',
      'To increase module completion speed',
    ],
    correctIndex: 2,
  },
  {
    id: 6,
    module: 3,
    text: 'When CQAF detects a drop in attention, what action does it take?',
    options: [
      'It ends the learning session automatically',
      'It provides an immediate cognitive intervention to re-engage the learner',
      'It skips ahead to a new topic',
      'It pauses the timer and notifies the instructor',
    ],
    correctIndex: 1,
  },
];

type AnswerMap = Record<number, number>; // questionId → selected option index

export default function QuizPage() {
  const router = useRouter();
  const [session, setSession] = useState<{ id: string; mode: string } | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const stored = localStorage.getItem('cqaf_session');
    if (stored) setSession(JSON.parse(stored));
  }, []);

  const handleSelect = (questionId: number, optionIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = async () => {
    if (!session) return;
    if (Object.keys(answers).length < QUESTIONS.length) {
      toast.warning('Please answer all questions before submitting.');
      return;
    }

    setIsSubmitting(true);

    const correct = QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length;
    const finalScore = Math.round((correct / QUESTIONS.length) * 100);
    setScore(finalScore);
    setSubmitted(true);

    const answerLog = QUESTIONS.map((q) => ({
      questionId: q.id,
      selected: answers[q.id],
      correct: q.correctIndex,
      isCorrect: answers[q.id] === q.correctIndex,
    }));

    try {
      // Submit quiz to dedicated /api/quiz endpoint
      const res = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: session.id,
          score: finalScore,
          answers: answerLog,
        }),
      });
      if (!res.ok) throw new Error('Quiz API error');

      // Also emit a quiz_submit tracking event via the core tracker
      await trackEvent(
        cqafEventWrapper({
          sessionId: session.id,
          mode: session.mode,
          type: 'quiz_submit',
          timestamp: 0,
          metadata: { score: finalScore, correct, total: QUESTIONS.length },
        })
      );

      toast.success('Evaluation complete. Results recorded.');
    } catch {
      toast.error('Failed to sync results. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getOptionStyle = (question: (typeof QUESTIONS)[0], optionIndex: number) => {
    if (!submitted) {
      const isSelected = answers[question.id] === optionIndex;
      return isSelected
        ? 'border-blue-500 bg-blue-50 text-blue-900'
        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50 cursor-pointer';
    }
    if (optionIndex === question.correctIndex) return 'border-green-500 bg-green-50 text-green-900';
    if (answers[question.id] === optionIndex) return 'border-red-400 bg-red-50 text-red-800';
    return 'border-gray-200 bg-white text-gray-400';
  };

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-[#F9FAFB] py-12 px-6">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-2">
            <Brain className="w-4 h-4" />
            Post-Learning Evaluation
          </div>
          <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">
            Retention Assessment
          </h1>
          <p className="text-gray-500">
            {QUESTIONS.length} questions · Based on Modules 1–3
            {session && (
              <span className="ml-2 text-xs text-gray-400">
                ({session.mode.toUpperCase()} group)
              </span>
            )}
          </p>
        </div>

        {/* Score banner (shown after submit) */}
        {submitted && (
          <Card
            className={`p-6 border text-center rounded-xl shadow-none ${
              score >= 70
                ? 'bg-green-50 border-green-200'
                : score >= 50
                  ? 'bg-yellow-50 border-yellow-200'
                  : 'bg-red-50 border-red-200'
            }`}
          >
            <p className="text-sm text-gray-500 mb-1">Your Score</p>
            <p
              className={`text-5xl font-bold ${
                score >= 70 ? 'text-green-700' : score >= 50 ? 'text-yellow-700' : 'text-red-700'
              }`}
            >
              {score}%
            </p>
            <p className="text-sm text-gray-500 mt-2">
              {QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length} of{' '}
              {QUESTIONS.length} correct
            </p>
          </Card>
        )}

        {/* Questions */}
        {QUESTIONS.map((question, qi) => (
          <Card key={question.id} className="p-6 bg-white border-gray-200 rounded-xl shadow-none">
            <div className="flex gap-3 mb-5">
              <span className="shrink-0 w-7 h-7 rounded-full bg-gray-100 text-gray-500 text-sm font-semibold flex items-center justify-center">
                {qi + 1}
              </span>
              <p className="text-gray-900 font-medium leading-snug">{question.text}</p>
            </div>

            <div className="space-y-2.5 ml-10">
              {question.options.map((option, oi) => (
                <button
                  key={oi}
                  onClick={() => handleSelect(question.id, oi)}
                  className={`w-full text-left p-3.5 rounded-lg border transition-colors text-sm flex items-center justify-between gap-3 ${getOptionStyle(question, oi)}`}
                >
                  <span>{option}</span>
                  {submitted && oi === question.correctIndex && (
                    <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  )}
                  {submitted && answers[question.id] === oi && oi !== question.correctIndex && (
                    <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                  )}
                </button>
              ))}
            </div>

            {submitted && answers[question.id] !== question.correctIndex && (
              <p className="ml-10 mt-3 text-xs text-green-700 bg-green-50 border border-green-100 rounded-lg p-2.5">
                ✓ Correct answer: {question.options[question.correctIndex]}
              </p>
            )}
          </Card>
        ))}

        {/* Submit / Dashboard CTA */}
        <div className="flex flex-col items-center gap-3 pb-12">
          {!submitted ? (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || Object.keys(answers).length < QUESTIONS.length}
              className="w-full max-w-sm bg-blue-600 hover:bg-blue-700 text-white rounded-full py-6 text-base font-medium"
            >
              {isSubmitting ? 'Submitting…' : 'Submit Evaluation'}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          ) : (
            <Button
              onClick={() => router.push('/dashboard')}
              className="w-full max-w-sm bg-gray-900 hover:bg-gray-800 text-white rounded-full py-6 text-base font-medium"
            >
              View Statistical Dashboard
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          )}
          {!submitted && (
            <p className="text-xs text-gray-400">
              {Object.keys(answers).length} of {QUESTIONS.length} answered
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

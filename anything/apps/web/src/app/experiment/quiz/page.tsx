'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, CheckCircle2, Timer } from 'lucide-react';

const quizQuestions = [
  {
    question: 'What is a variable in programming?',
    options: [
      'A constant value that never changes',
      'A container for storing data values',
      'A type of logic gate',
      'A function that returns nothing',
    ],
    answer: 1,
  },
  {
    question: 'Which control structure is used to repeat code a specific number of times?',
    options: ['If-Else', 'Switch', 'For Loop', 'Variable Declaration'],
    answer: 2,
  },
  {
    question: 'Why are functions useful in programming?',
    options: [
      'They make code run slower',
      'They allow code to be reused and modular',
      'They are used to declare variables',
      'They are only used for math',
    ],
    answer: 1,
  },
  {
    question: 'What is an array index usually started with?',
    options: ['1', '-1', '0', 'Any number'],
    answer: 2,
  },
  {
    question: 'What does an If-Else statement help a program do?',
    options: [
      'Store multiple values',
      'Define a new function',
      'Make decisions based on conditions',
      'Repeat a task infinitely',
    ],
    answer: 2,
  },
];

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    const sId = localStorage.getItem('cqaf_session_id');
    if (!sId) {
      router.push('/');
      return;
    }
    setSessionId(sId);
  }, [router]);

  const handleAnswer = (idx: number) => {
    if (idx === quizQuestions[currentQuestion].answer) {
      setScore((prev) => prev + 1);
    }

    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      finishQuiz(score + (idx === quizQuestions[currentQuestion].answer ? 1 : 0));
    }
  };

  const finishQuiz = async (finalScore: number) => {
    if (typeof window === 'undefined') return;
    setIsFinished(true);
    const sId = localStorage.getItem('cqaf_session_id');

    try {
      await fetch('/api/quiz', {
        method: 'POST',
        body: JSON.stringify({
          sessionId: sId,
          score: finalScore,
          total: quizQuestions.length,
          isDelayed: false,
        }),
      });

      // Also log the completion event
      await fetch('/api/events', {
        method: 'POST',
        body: JSON.stringify({
          sessionId: sId,
          eventType: 'quiz_complete',
          metadata: { score: finalScore, total: quizQuestions.length },
        }),
      });
    } catch (e) {
      console.error('Failed to save quiz results', e);
    }
  };

  if (isFinished) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 font-inter">
        <Card className="mx-auto w-full max-w-md border-none shadow-xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
              <CheckCircle2 size={40} />
            </div>
            <CardTitle className="text-3xl font-black">Assessment Complete!</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="mb-8 text-slate-600">
              Your performance has been recorded as part of the experimental data.
            </p>
            <div className="mb-10 rounded-2xl bg-slate-100 p-8">
              <span className="text-sm font-bold uppercase tracking-widest text-slate-500">
                Your Score
              </span>
              <div className="text-6xl font-black text-slate-900">
                {score}/{quizQuestions.length}
              </div>
            </div>
            <Button
              className="h-14 w-full bg-blue-600 text-lg font-bold shadow-lg shadow-blue-100 hover:bg-blue-700"
              onClick={() => router.push('/results')}
            >
              VIEW LIVE RESEARCH RESULTS
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-inter">
      <main className="mx-auto max-w-2xl px-4 py-20">
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="text-blue-600" />
            <h1 className="text-xl font-bold text-slate-900">Post-Study Assessment</h1>
          </div>
          <div className="text-sm font-bold text-slate-500">
            QUESTION {currentQuestion + 1} OF {quizQuestions.length}
          </div>
        </div>

        <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full bg-blue-600 transition-all duration-500"
            style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
          />
        </div>

        <Card className="border-none shadow-xl">
          <CardHeader className="pt-10">
            <CardTitle className="text-2xl font-bold leading-tight text-slate-900">
              {quizQuestions[currentQuestion].question}
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-10 pt-6">
            <div className="grid gap-4">
              {quizQuestions[currentQuestion].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className="flex w-full items-center justify-between rounded-xl border-2 border-slate-100 p-5 text-left font-medium text-slate-700 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 active:scale-95"
                >
                  <span>{option}</span>
                  <div className="h-6 w-6 rounded-full border-2 border-slate-200 bg-white" />
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

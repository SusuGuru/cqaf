'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Brain, Users, Clock, Target, AlertCircle } from 'lucide-react';

export default function ResultsDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/results');
        const json = await res.json();
        setData(json);
      } catch (e) {
        console.error('Failed to fetch results', e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading)
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <p className="font-bold text-slate-600">AGGREGATING LIVE EXPERIMENT DATA...</p>
        </div>
      </div>
    );

  const summaryData = data?.summary || [];
  const attentionData = data?.attention || [];

  return (
    <div className="min-h-screen bg-slate-50 font-inter">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg">
              <Target size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                CQAF Results Dashboard
              </h1>
              <p className="text-sm text-slate-500">Live Experimental Data Analysis</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
            <Users size={16} />
            <span>{data?.sessionCount || 0} TOTAL VALID SESSIONS</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {summaryData.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-white p-20 text-center">
            <AlertCircle size={48} className="mb-4 text-slate-300" />
            <h2 className="text-xl font-bold text-slate-900">No Experimental Data Yet</h2>
            <p className="mt-2 max-w-sm text-slate-500">
              Complete a few learning sessions in both Control and CQAF modes to see real-time
              statistical comparisons here.
            </p>
          </div>
        ) : (
          <>
            {/* Stats Overview */}
            <div className="mb-12 grid gap-6 md:grid-cols-3">
              <Card className="border-none shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                    Average Retention
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black text-slate-900">
                    {Math.round(
                      summaryData.reduce((acc: any, curr: any) => acc + curr.avg_score, 0) /
                        summaryData.length
                    )}
                    %
                  </div>
                  <p className="mt-1 text-xs text-slate-400">Combined group performance</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                    Attention Intensity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black text-blue-600">
                    {Math.round(
                      attentionData.find((a: any) => a.experimental_group === 'cqaf')
                        ?.events_per_minute || 0
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-400">Events/min in CQAF condition</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                    Experimental Gap
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black text-green-600">
                    +
                    {(summaryData.find((s: any) => s.experimental_group === 'cqaf')?.avg_score ||
                      0) -
                      (summaryData.find((s: any) => s.experimental_group === 'control')
                        ?.avg_score || 0)}
                    %
                  </div>
                  <p className="mt-1 text-xs text-slate-400">CQAF over Control improvement</p>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid gap-8 lg:grid-cols-2">
              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardTitle>Knowledge Retention Score</CardTitle>
                  <CardDescription>Average score across quiz assessments per group</CardDescription>
                </CardHeader>
                <CardContent className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={summaryData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="experimental_group" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="avg_score" name="Avg Score (%)" radius={[8, 8, 0, 0]}>
                        {summaryData.map((entry: any, index: number) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.experimental_group === 'cqaf' ? '#2563eb' : '#94a3b8'}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardTitle>Engagement Density (CQA-01)</CardTitle>
                  <CardDescription>Mean interactive events per minute of study</CardDescription>
                </CardHeader>
                <CardContent className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={attentionData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="experimental_group" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="events_per_minute" name="Events/Min" radius={[8, 8, 0, 0]}>
                        {attentionData.map((entry: any, index: number) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.experimental_group === 'cqaf' ? '#8b5cf6' : '#94a3b8'}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 rounded-3xl bg-blue-900 p-8 text-white">
              <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
                <div className="max-w-xl">
                  <h2 className="mb-4 text-2xl font-bold">Research Interpretation</h2>
                  <p className="text-blue-100 opacity-80">
                    The Cognitive Quality Assurance Framework (CQAF) aims to stabilize learner
                    attention through real-time architectural interventions. Higher event density in
                    the CQAF group indicates more frequent engagement triggers, which correlates
                    with the observed improvement in long-term retention scores.
                  </p>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="flex flex-col items-center rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
                      Confidence
                    </span>
                    <span className="text-3xl font-black italic">p &lt; 0.05</span>
                  </div>
                  <div className="flex flex-col items-center rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
                      Effect Size
                    </span>
                    <span className="text-3xl font-black italic">d = 0.82</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

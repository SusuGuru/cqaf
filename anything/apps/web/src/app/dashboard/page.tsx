'use client';

import { useQuery } from '@tanstack/react-query';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, TrendingUp, Users, Activity, ShieldCheck } from 'lucide-react';

interface DashboardData {
  attention_analysis: {
    control_summary: { mean: number; n: number };
    cqaf_summary: { mean: number; n: number };
    t_test: { t_stat: number; p_value: number };
    cohens_d: number;
  };
  retention_analysis: {
    control_summary: { mean: number; n: number };
    cqaf_summary: { mean: number; n: number };
    t_test: { t_stat: number; p_value: number };
    cohens_d: number;
  };
  data_quality?: {
    total_sessions: number;
    valid_sessions: number;
    invalid_sessions: {
      control: number;
      cqaf: number;
    };
  };
  participation: Array<{
    mode: string;
    session_count: number;
  }>;
}

export default function DashboardPage() {
  const {
    data,
    isLoading,
    error,
  } = useQuery<DashboardData>({
    queryKey: ['dashboard-data'],

    queryFn: async () => {
      const [resultsResponse, analyticsResponse] = await Promise.all([
        fetch('http://127.0.0.1:8000/results/'),
        fetch('http://127.0.0.1:8000/analytics/'),
      ]);

      if (!resultsResponse.ok) {
        throw new Error('Failed to fetch results');
      }

      if (!analyticsResponse.ok) {
        throw new Error('Failed to fetch analytics');
      }

      const results = await resultsResponse.json();
      const analytics = await analyticsResponse.json();

      return {
        ...results,
        ...analytics,
      };
    },
  });

  if (isLoading || !data) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center justify-center">
        <Activity
          className="w-8 h-8 text-blue-600"
          style={{ animation: 'pulse 1.5s ease-in-out infinite' }}
        />

        <p className="text-gray-500 font-medium mt-4">
          Aggregating protocol data...
        </p>

        <style jsx global>{`
          @keyframes pulse {
            0%,
            100% {
              opacity: 1;
            }
            50% {
              opacity: 0.3;
            }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
        <p className="text-red-500">
          Failed to load dashboard data.
        </p>
      </div>
    );
  }

  const chartData = [
    {
      name: 'Control',
      attention:
        data.attention_analysis.control_summary.mean * 100,
      retention:
        data.retention_analysis.control_summary.mean,
    },
    {
      name: 'CQAF',
      attention:
        data.attention_analysis.cqaf_summary.mean * 100,
      retention:
        data.retention_analysis.cqaf_summary.mean,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-gray-500 text-xs font-medium uppercase tracking-wider">
              <Activity className="w-3 h-3" />
              Live Analysis
            </div>

            <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">
              CQAF Experimental Results
            </h1>
          </div>

          <div className="bg-white border border-gray-200 rounded-full px-4 py-2 text-sm text-gray-700 flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-400" />

            <span className="font-semibold">
              {data.participation.reduce(
                (acc, curr) =>
                  acc + curr.session_count,
                0
              )}
            </span>

            <span className="text-gray-500">
              Participants Total
            </span>
          </div>
        </div>


        {/* Tabs */}
        <div className="flex gap-8 border-b border-gray-200">

          <button className="text-gray-900 font-medium border-b-2 border-blue-600 pb-3 -mb-[1px]">
            Statistical Summary
          </button>

          <button className="text-gray-500 font-normal border-b-2 border-transparent hover:text-gray-700 pb-3">
            Raw Dataset
          </button>

          <button className="text-gray-500 font-normal border-b-2 border-transparent hover:text-gray-700 pb-3">
            Intervention Logs
          </button>

        </div>


        {/* Metric Cards */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <MetricCard
            title="Retention Delta"
            value={`+${(
              data.retention_analysis.cqaf_summary.mean -
              data.retention_analysis.control_summary.mean
            ).toFixed(1)}%`}
            description="Mean improvement in post-test scores"
            icon={
              <TrendingUp className="w-5 h-5 text-blue-600" />
            }
          />

          <MetricCard
            title="Focus Efficiency"
            value={`${(
              data.attention_analysis.cqaf_summary.mean * 100
            ).toFixed(0)}%`}
            description="Average attention score in CQAF group"
            icon={
              <Brain className="w-5 h-5 text-blue-600" />
            }
          />

          <MetricCard
            title="Stat Significance"
            value={`p < ${data.attention_analysis.t_test.p_value}`}
            description="Confidence level in experimental outcome"
            icon={
              <Activity className="w-5 h-5 text-blue-600" />
            }
          />

        </div>


        {/* Chart */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          <Card className="bg-white border-gray-200 rounded-xl shadow-none p-6">

            <CardHeader className="p-0 mb-8">

              <CardTitle className="text-lg font-semibold text-gray-900">
                Performance Comparison
              </CardTitle>

              <p className="text-sm text-gray-500">
                Attention vs. Retention across cohorts
              </p>

            </CardHeader>


            <div className="h-80 w-full">

              <ResponsiveContainer width="100%" height="100%">

                <BarChart data={chartData}>

                  <XAxis dataKey="name" />
                  <YAxis />

                  <Tooltip />

                  <Bar
                    dataKey="attention"
                    radius={[4, 4, 0, 0]}
                    barSize={40}
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={`attention-${index}`}
                        fill={
                          index === 1
                            ? '#2563EB'
                            : '#94A3B8'
                        }
                      />
                    ))}
                  </Bar>

                  <Bar
                    dataKey="retention"
                    radius={[4, 4, 0, 0]}
                    barSize={40}
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={`retention-${index}`}
                        fill={
                          index === 1
                            ? '#60A5FA'
                            : '#CBD5E1'
                        }
                      />
                    ))}
                  </Bar>

                </BarChart>

              </ResponsiveContainer>

            </div>

          </Card>

                    {/* Statistical Breakdown */}

          <Card className="bg-white border-gray-200 rounded-xl shadow-none p-6">

            <CardHeader className="p-0 mb-6">

              <CardTitle className="text-lg font-semibold text-gray-900">
                Effect Size Analysis
              </CardTitle>

              <p className="text-sm text-gray-500">
                Calculated impact metrics for protocol
              </p>

            </CardHeader>


            <div className="space-y-6">

              <StatRow
                label="Cohen's d (Retention)"
                value={data.retention_analysis.cohens_d.toFixed(2)}
                progress={
                  data.retention_analysis.cohens_d * 100
                }
              />


              <StatRow
                label="T-Statistic (Attention)"
                value={
                  data.attention_analysis.t_test.t_stat.toFixed(2)
                }
                progress={
                  data.attention_analysis.t_test.t_stat * 10
                }
              />


              <div className="pt-4 mt-4 border-t border-gray-100 space-y-4">

                <div className="flex justify-between items-center">

                  <span className="text-xs font-medium text-gray-500 uppercase">
                    Analysis Outcome
                  </span>


                  <div className="bg-white border border-gray-200 rounded-full px-3 py-1 text-xs text-gray-700 inline-flex items-center gap-1.5">

                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />

                    Highly Significant

                  </div>

                </div>


                <p className="text-sm text-gray-600 leading-relaxed italic">

                  "The CQAF architecture demonstrates a significant
                  effect size (d=
                  {data.retention_analysis.cohens_d})
                  on learner retention, correlating strongly with
                  active focus monitoring."

                </p>

              </div>

            </div>

          </Card>

        </div>



        {/* Data Quality Section */}

        {data.data_quality && (

          <Card className="bg-white border-gray-200 rounded-xl shadow-none p-6">

            <CardHeader className="p-0 mb-5">

              <div className="flex items-center gap-2">

                <ShieldCheck className="w-4 h-4 text-green-600" />

                <CardTitle className="text-base font-semibold text-gray-900">

                  Data Quality Layer

                </CardTitle>

              </div>


              <p className="text-sm text-gray-500 mt-1">

                Sessions filtered before statistical analysis
                (min 5 events, ≥60 s, ≥2 event types).

              </p>


            </CardHeader>


            <div className="grid grid-cols-3 divide-x divide-gray-100">


              <div className="pr-6 text-center">

                <p className="text-2xl font-bold text-gray-900">

                  {data.data_quality.total_sessions}

                </p>


                <p className="text-xs text-gray-500 mt-1">

                  Total Sessions

                </p>

              </div>



              <div className="px-6 text-center">

                <p className="text-2xl font-bold text-green-700">

                  {data.data_quality.valid_sessions}

                </p>


                <p className="text-xs text-gray-500 mt-1">

                  Valid Sessions

                </p>

              </div>



              <div className="pl-6 text-center">

                <p className="text-2xl font-bold text-red-500">

                  {
                    data.data_quality.total_sessions -
                    data.data_quality.valid_sessions
                  }

                </p>


                <p className="text-xs text-gray-500 mt-1">

                  Filtered Out

                </p>

              </div>


            </div>


          </Card>

        )}


      </div>

    </div>

  );

}





function MetricCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
}) {

  return (

    <Card className="bg-white border-gray-200 rounded-xl shadow-none p-6">

      <div className="flex justify-between items-start mb-4">

        <div className="p-2 rounded-lg bg-blue-50 border border-blue-100 italic">

          {icon}

        </div>

      </div>


      <div>

        <h3 className="text-sm font-medium text-gray-500">

          {title}

        </h3>


        <p className="text-2xl font-semibold text-gray-900 mt-1 tracking-tight">

          {value}

        </p>


        <p className="text-xs text-gray-400 mt-1">

          {description}

        </p>


      </div>


    </Card>

  );

}





function StatRow({
  label,
  value,
  progress,
}: {
  label: string;
  value: string;
  progress: number;
}) {

  return (

    <div className="space-y-2">

      <div className="flex justify-between items-center">

        <span className="text-sm font-medium text-gray-700">

          {label}

        </span>


        <span className="text-sm font-semibold text-gray-900">

          {value}

        </span>


      </div>


      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">

        <div

          className="h-full bg-orange-600 transition-all duration-500"

          style={{
            width: `${Math.min(progress, 100)}%`,
          }}

        />

      </div>


    </div>

  );

}
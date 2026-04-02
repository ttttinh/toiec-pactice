import React from 'react';
import { Test, TestAttempt } from '../types';
import { FileText, Play, History, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { format } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface HistoryDashboardProps {
  tests: Test[];
  attempts: TestAttempt[];
  onSelectTest: (test: Test) => void;
}

export const HistoryDashboard: React.FC<HistoryDashboardProps> = ({ tests, attempts, onSelectTest }) => {
  const getLatestAttempt = (testId: string) => {
    const testAttempts = attempts.filter(a => a.testId === testId);
    if (testAttempts.length === 0) return null;
    return testAttempts.sort((a, b) => b.completedAt - a.completedAt)[0];
  };

  const getImprovement = (testId: string) => {
    const testAttempts = attempts.filter(a => a.testId === testId).sort((a, b) => a.completedAt - b.completedAt);
    if (testAttempts.length < 2) return 'none';
    
    const last = testAttempts[testAttempts.length - 1];
    const prev = testAttempts[testAttempts.length - 2];
    
    if (last.score > prev.score) return 'up';
    if (last.score < prev.score) return 'down';
    return 'none';
  };

  const chartData = attempts
    .sort((a, b) => a.completedAt - b.completedAt)
    .map(a => ({
      date: format(a.completedAt, 'MMM d'),
      score: Math.round((a.score / a.totalQuestions) * 100)
    }));

  return (
    <div className="max-w-6xl mx-auto p-8 space-y-12">
      {/* Progress Chart */}
      {attempts.length > 0 && (
        <div className="p-8 bg-white border border-zinc-200 rounded-2xl shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono uppercase tracking-widest text-zinc-500">Overall Progress</h3>
            <div className="flex items-center space-x-2 text-zinc-900 font-serif italic text-xl">
              <TrendingUp className="w-5 h-5" />
              <span>Performance Trend</span>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontFamily: 'monospace', fill: '#999' }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontFamily: 'monospace', fill: '#999' }}
                  domain={[0, 100]}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#18181b" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#18181b', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Test List */}
      <div className="space-y-6">
        <h3 className="text-sm font-mono uppercase tracking-widest text-zinc-500">Available Tests</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tests.map((test) => {
            const latest = getLatestAttempt(test.id);
            const improvement = getImprovement(test.id);

            return (
              <div 
                key={test.id}
                className="group p-6 bg-white border border-zinc-200 rounded-2xl hover:border-zinc-900 transition-all duration-300 flex items-center justify-between shadow-sm"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-zinc-100 rounded-xl group-hover:bg-zinc-900 group-hover:text-white transition-colors">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-lg font-serif italic text-zinc-900">{test.title}</h4>
                      {test.isPublic && (
                        <span className="px-1.5 py-0.5 bg-zinc-900 text-white text-[8px] font-mono uppercase tracking-widest rounded">Public</span>
                      )}
                    </div>
                    <div className="flex items-center space-x-3 mt-1">
                      <span className="text-[10px] font-mono text-zinc-400 uppercase">
                        {test.questions.length} Questions
                      </span>
                      {latest && (
                        <>
                          <span className="text-zinc-200">|</span>
                          <span className="text-[10px] font-mono text-zinc-900 font-bold">
                            Best: {Math.round((latest.score / latest.totalQuestions) * 100)}%
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  {latest && (
                    <div className="flex flex-col items-end">
                      {improvement === 'up' && <TrendingUp className="w-5 h-5 text-emerald-500" />}
                      {improvement === 'down' && <TrendingDown className="w-5 h-5 text-rose-500" />}
                      {improvement === 'none' && <Minus className="w-5 h-5 text-zinc-300" />}
                      <span className="text-[10px] font-mono text-zinc-400 uppercase mt-1">Trend</span>
                    </div>
                  )}
                  <button
                    onClick={() => onSelectTest(test)}
                    className="p-3 bg-zinc-900 text-white rounded-xl hover:bg-zinc-800 transition-colors shadow-lg"
                  >
                    <Play className="w-5 h-5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      {attempts.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-sm font-mono uppercase tracking-widest text-zinc-500">Recent Activity</h3>
          <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm">
            {attempts.sort((a, b) => b.completedAt - a.completedAt).slice(0, 5).map((attempt, idx) => {
              const test = tests.find(t => t.id === attempt.testId);
              return (
                <div 
                  key={attempt.id}
                  className={`p-4 flex items-center justify-between ${idx !== 4 ? 'border-b border-zinc-100' : ''}`}
                >
                  <div className="flex items-center space-x-4">
                    <History className="w-4 h-4 text-zinc-400" />
                    <div>
                      <p className="text-sm font-medium text-zinc-900">{test?.title || 'Unknown Test'}</p>
                      <p className="text-[10px] font-mono text-zinc-400 uppercase">
                        {format(attempt.completedAt, 'MMM d, yyyy HH:mm')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-serif italic text-zinc-900">{attempt.score}/{attempt.totalQuestions}</p>
                    <p className="text-[10px] font-mono text-zinc-400 uppercase">
                      {Math.floor(attempt.timeSpent / 60)}m {attempt.timeSpent % 60}s
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

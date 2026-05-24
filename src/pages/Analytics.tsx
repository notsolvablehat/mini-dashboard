import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMetrics } from '../store/slices/metricsSlice';
import type { Todo } from '../api/metricsApi';
import type { RootState, AppDispatch } from '../store';
import { DataTable } from '../components/ui/DataTable';
import { MetricCard } from '../components/ui/MetricCard';
import { Loader } from '../components/ui/Loader';

export const Analytics: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { todos, totalTasks, completed, posts, status } =
    useSelector((s: RootState) => s.metrics);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchMetrics());
  }, [dispatch, status]);

  const completionRate =
    totalTasks > 0 ? Math.round((completed / totalTasks) * 100) : 0;

  const columns = [
    { key: 'id' as const, header: '#', render: (v: Todo[keyof Todo]) => (
      <span className="text-zinc-500 font-mono text-xs">{String(v)}</span>
    )},
    { key: 'title' as const, header: 'Task Title', render: (v: Todo[keyof Todo]) => (
      <span className="capitalize text-zinc-200">{String(v)}</span>
    )},
    { key: 'userId' as const, header: 'User', render: (v: Todo[keyof Todo]) => (
      <span className="text-xs text-zinc-400 font-mono">UID-{String(v)}</span>
    )},
    { key: 'completed' as const, header: 'Status', render: (v: Todo[keyof Todo]) => (
      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
        v
          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
          : 'bg-amber-500/15 text-amber-400 border border-amber-500/25'
      }`}>
        {v ? 'Done' : 'Pending'}
      </span>
    )},
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white mb-1">Analytics</h2>
        <p className="text-sm text-zinc-400">Detailed breakdown of task and activity data.</p>
      </div>

      {status === 'loading' ? (
        <Loader size="lg" className="py-16" />
      ) : (
        <>
          {/* Summary stat cards */}
          <div className="grid grid-cols-3 gap-4">
            <MetricCard
              title="Completion Rate"
              value={`${completionRate}%`}
              color="emerald"
              trend="of all tasks"
              trendUp={completionRate >= 50}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              }
            />
            <MetricCard
              title="Avg Tasks / User"
              value={(totalTasks / 10).toFixed(1)}
              color="indigo"
              trend="across 10 users"
              trendUp
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              }
            />
            <MetricCard
              title="Total Posts"
              value={posts.length}
              color="rose"
              trend="activity items"
              trendUp
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              }
            />
          </div>

          {/* Todos data table */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-300 mb-3 uppercase tracking-wide">
              Tasks Table ({todos.length} total)
            </h3>
            <DataTable data={todos} columns={columns} pageSize={10} />
          </div>
        </>
      )}
    </div>
  );
};

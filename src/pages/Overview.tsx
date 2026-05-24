import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMetrics } from '../store/slices/metricsSlice';
import { fetchUser } from '../store/slices/userSlice';
import { fetchNotifications } from '../store/slices/notificationsSlice';
import type { RootState, AppDispatch } from '../store';
import { MetricCard } from '../components/ui/MetricCard';
import { ActivityFeed } from '../components/ui/ActivityFeed';
import { Loader } from '../components/ui/Loader';

interface OverviewProps {
  hostElement: HTMLElement | null;
}

export const Overview: React.FC<OverviewProps> = ({ hostElement }) => {
  const dispatch = useDispatch<AppDispatch>();
  const metrics = useSelector((s: RootState) => s.metrics);
  const userId = 1; // Could be driven by prop from custom element attribute

  useEffect(() => {
    if (metrics.status === 'idle') {
      dispatch(fetchMetrics());
      dispatch(fetchUser(userId));
      dispatch(fetchNotifications());
    }
  }, [dispatch, metrics.status, userId]);

  // Fire component-ready once data loads
  useEffect(() => {
    if (metrics.status === 'succeeded' && hostElement) {
      hostElement.dispatchEvent(
        new CustomEvent('component-ready', {
          detail: { userId: String(userId) },
          bubbles: true,
          composed: true,
        })
      );
    }
  }, [metrics.status, hostElement, userId]);

  const completionPct =
    metrics.totalTasks > 0
      ? Math.round((metrics.completed / metrics.totalTasks) * 100)
      : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white mb-1">Dashboard Overview</h2>
        <p className="text-sm text-zinc-400">Here's what's happening today.</p>
      </div>

      {/* Metric cards */}
      {metrics.status === 'loading' ? (
        <Loader size="lg" className="py-16" />
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Total Tasks"
            value={metrics.totalTasks}
            color="indigo"
            trend="this sprint"
            trendUp
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            }
          />
          <MetricCard
            title="Completed"
            value={metrics.completed}
            color="emerald"
            trend={`${completionPct}% done`}
            trendUp
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <MetricCard
            title="Pending"
            value={metrics.pending}
            color="amber"
            trend="in progress"
            trendUp={false}
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <MetricCard
            title="Posts"
            value={metrics.posts.length}
            color="rose"
            trend="total activity"
            trendUp
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
            }
          />
        </div>
      )}

      {/* Activity feed */}
      <ActivityFeed />
    </div>
  );
};

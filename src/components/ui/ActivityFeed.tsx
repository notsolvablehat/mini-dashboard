import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { Loader } from './Loader';

export const ActivityFeed: React.FC = () => {
  const { posts, status } = useSelector((s: RootState) => s.metrics);

  if (status === 'loading') {
    return <Loader className="py-12" />;
  }

  if (status === 'failed') {
    return <p className="text-rose-400 text-sm py-6 text-center">Failed to load activity.</p>;
  }

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <h3 className="text-sm font-semibold text-zinc-300 mb-4 tracking-wide uppercase">
        Recent Activity
      </h3>
      <ul className="space-y-3 max-h-80 overflow-y-auto pr-1 scrollbar-thin">
        {posts.slice(0, 15).map((post) => (
          <li
            key={post.id}
            className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors duration-150"
          >
            {/* Avatar circle with user initial */}
            <div className="shrink-0 w-8 h-8 rounded-full bg-indigo-600/40 text-indigo-300 flex items-center justify-center text-xs font-bold">
              {post.userId}
            </div>
            <div className="min-w-0">
              <p className="text-sm text-zinc-200 font-medium leading-snug line-clamp-1 capitalize">
                {post.title}
              </p>
              <p className="text-xs text-zinc-500 mt-0.5 line-clamp-1">{post.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

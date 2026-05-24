import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNotifications, markRead, markAllRead } from '../store/slices/notificationsSlice';
import type { RootState, AppDispatch } from '../store';
import { Loader } from '../components/ui/Loader';

export const Notifications: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, unreadCount, status } = useSelector((s: RootState) => s.notifications);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchNotifications());
  }, [dispatch, status]);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Notifications</h2>
          <p className="text-sm text-zinc-400">
            {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            id="mark-all-read-btn"
            onClick={() => dispatch(markAllRead())}
            className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors px-3 py-1.5 rounded-lg border border-indigo-500/30 hover:border-indigo-500/60"
          >
            Mark all read
          </button>
        )}
      </div>

      {status === 'loading' ? (
        <Loader size="lg" className="py-16" />
      ) : status === 'failed' ? (
        <p className="text-rose-400 text-sm py-6 text-center">Failed to load notifications.</p>
      ) : (
        <ul className="space-y-2">
          {items.map((item) => (
            <li
              key={item.id}
              onClick={() => dispatch(markRead(item.id))}
              className={`
                flex items-start gap-4 p-4 rounded-xl border cursor-pointer
                transition-all duration-150
                ${item.read
                  ? 'border-white/5 bg-white/3 opacity-60 hover:opacity-80'
                  : 'border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-500/10'
                }
              `}
            >
              {/* Unread dot */}
              <div className={`mt-1.5 shrink-0 w-2 h-2 rounded-full transition-colors ${item.read ? 'bg-zinc-600' : 'bg-indigo-400'}`} />

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className={`text-sm font-medium capitalize leading-snug line-clamp-1 ${item.read ? 'text-zinc-400' : 'text-white'}`}>
                    {item.name}
                  </p>
                  <span className="text-xs text-zinc-600 shrink-0">#{item.id}</span>
                </div>
                <p className="text-xs text-zinc-500 mt-1 line-clamp-2">{item.body}</p>
                <p className="text-xs text-zinc-600 mt-1">{item.email}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

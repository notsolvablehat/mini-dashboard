import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { RootState } from '../../store';

export const NotificationBell: React.FC = () => {
  const unreadCount = useSelector((s: RootState) => s.notifications.unreadCount);
  const navigate = useNavigate();

  return (
    <button
      id="notification-bell-btn"
      onClick={() => navigate('/notifications')}
      className="relative p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors duration-150"
      aria-label={`${unreadCount} unread notifications`}
    >
      {/* Bell SVG */}
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>

      {unreadCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 animate-pulse">
          {unreadCount > 99 ? '99+' : unreadCount}
        </span>
      )}
    </button>
  );
};

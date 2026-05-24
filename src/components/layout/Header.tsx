import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { NotificationBell } from '../ui/NotificationBell';
import { ThemeToggle } from '../ui/ThemeToggle';
import { UserAvatar } from '../ui/UserAvatar';

export const Header: React.FC = () => {
  const currentRoute = useSelector((s: RootState) => s.ui.currentRoute);

  return (
    <header className="shrink-0 h-14 flex items-center justify-between px-6 border-b border-white/10 bg-zinc-950/60 backdrop-blur-md">
      {/* Page title */}
      <h1 className="text-base font-semibold text-white tracking-wide">{currentRoute}</h1>

      {/* Right controls */}
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <NotificationBell />
        <div className="w-px h-6 bg-white/10 mx-1" />
        <UserAvatar />
      </div>
    </header>
  );
};

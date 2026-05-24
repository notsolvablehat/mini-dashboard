import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? '')
    .join('');
}

export const UserAvatar: React.FC = () => {
  const { profile, status } = useSelector((s: RootState) => s.user);

  if (status === 'loading' || !profile) {
    return (
      <div className="w-8 h-8 rounded-full bg-zinc-700 animate-pulse" />
    );
  }

  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-lg">
        {getInitials(profile.name)}
      </div>
      <div className="hidden sm:block">
        <p className="text-sm font-medium text-white leading-none">{profile.name}</p>
        <p className="text-xs text-zinc-400 mt-0.5">{profile.company.name}</p>
      </div>
    </div>
  );
};

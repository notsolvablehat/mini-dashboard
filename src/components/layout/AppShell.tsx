import React from 'react';
import { Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface AppShellProps {
  hostElement: HTMLElement | null;
}

export const AppShell: React.FC<AppShellProps> = ({ hostElement }) => {
  const themeMode = useSelector((s: RootState) => s.theme.mode);

  return (
    <div
      className={`
        flex h-screen w-full overflow-hidden font-sans
        ${themeMode === 'dark'
          ? 'bg-zinc-900 text-zinc-100'
          : 'bg-zinc-100 text-zinc-900'
        }
      `}
    >
      <Sidebar hostElement={hostElement} />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

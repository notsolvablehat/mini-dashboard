import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTheme } from '../store/slices/themeSlice';
import type { RootState, AppDispatch } from '../store';
import type { Theme } from '../store/slices/themeSlice';

export const Settings: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const themeMode = useSelector((s: RootState) => s.theme.mode);
  const { profile } = useSelector((s: RootState) => s.user);

  const handleThemeChange = (value: Theme) => {
    dispatch(setTheme(value));
  };

  return (
    <div className="space-y-8 max-w-xl">
      <div>
        <h2 className="text-xl font-bold text-white mb-1">Settings</h2>
        <p className="text-sm text-zinc-400">Manage your dashboard preferences.</p>
      </div>

      {/* Appearance */}
      <section className="rounded-xl border border-white/10 bg-white/3 overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10">
          <h3 className="text-sm font-semibold text-zinc-200">Appearance</h3>
          <p className="text-xs text-zinc-500 mt-0.5">Choose how the dashboard looks.</p>
        </div>
        <div className="px-5 py-4 flex gap-3">
          {(['dark', 'light'] as Theme[]).map((t) => (
            <button
              key={t}
              id={`theme-${t}-btn`}
              onClick={() => handleThemeChange(t)}
              className={`
                flex-1 flex flex-col items-center gap-2 p-4 rounded-lg border transition-all duration-150 text-sm font-medium capitalize
                ${themeMode === t
                  ? 'border-indigo-500/60 bg-indigo-500/10 text-indigo-300'
                  : 'border-white/10 bg-white/3 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                }
              `}
            >
              {t === 'dark' ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                </svg>
              )}
              {t}
            </button>
          ))}
        </div>
      </section>

      {/* Profile (read-only from Redux) */}
      <section className="rounded-xl border border-white/10 bg-white/3 overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10">
          <h3 className="text-sm font-semibold text-zinc-200">Profile</h3>
          <p className="text-xs text-zinc-500 mt-0.5">Your account information (read-only).</p>
        </div>
        {profile ? (
          <dl className="divide-y divide-white/5">
            {[
              { label: 'Name', value: profile.name },
              { label: 'Username', value: `@${profile.username}` },
              { label: 'Email', value: profile.email },
              { label: 'Phone', value: profile.phone },
              { label: 'Company', value: profile.company.name },
              { label: 'City', value: profile.address.city },
            ].map(({ label, value }) => (
              <div key={label} className="px-5 py-3 flex items-center justify-between">
                <dt className="text-xs font-medium text-zinc-500">{label}</dt>
                <dd className="text-sm text-zinc-200">{value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="px-5 py-4 text-sm text-zinc-500">Loading profile...</p>
        )}
      </section>
    </div>
  );
};

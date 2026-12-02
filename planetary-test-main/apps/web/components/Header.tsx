'use client';

import { fetchPlanets } from '@planetary/store';
import { useAppDispatch, useAppSelector } from '@planetary/store';

export default function Header() {
  const dispatch = useAppDispatch();
  const { status, lastUpdated } = useAppSelector((state) => state.planets);
  const isLoading = status === 'loading';

  return (
    <header className="w-full border-b border-slate-800/80 px-4 py-4">
      <nav
        aria-label="Керування даними Сонячної системи"
        className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-3"
      >
          <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Solar System
          </h1>
          {lastUpdated && (
            <p className="text-xs text-slate-400">
              Оновлено:{' '}
              <time dateTime={lastUpdated}>
                {new Date(lastUpdated).toLocaleTimeString()}
              </time>
            </p>
          )}

        <button
          type="button"
          onClick={() => dispatch(fetchPlanets('/api/planets'))}
          disabled={isLoading}
          className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:border-slate-500 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? 'Оновлення...' : 'Оновити дані'}
        </button>
      </nav>
    </header>
  );
}
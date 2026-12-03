import { DestroyRef, inject, signal } from '@angular/core';

/** Call from a component field initializer. Returns a signal that ticks every second. */
export function useNow() {
  const now = signal(Date.now());
  const id = setInterval(() => now.set(Date.now()), 1000);
  inject(DestroyRef).onDestroy(() => clearInterval(id));
  return now;
}

export function formatCountdown(target: string, now: number): string {
  const diff = new Date(target).getTime() - now;
  if (diff <= 0) return 'Started / passed';

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${days}d ${hours}h ${minutes}m ${seconds}s`;
}
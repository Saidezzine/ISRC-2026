import { signal } from '@angular/core';
import { Observable } from 'rxjs';

/** Tiny helper: subscribe once to an HTTP observable and expose data/error as signals. */
export function load<T>(source: Observable<T>) {
  const data = signal<T | null>(null);
  const error = signal(false);
  source.subscribe({
    next: (value) => data.set(value),
    error: () => error.set(true),
  });
  return { data, error };
}

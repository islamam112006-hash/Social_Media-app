import { HttpEvent, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

// How long a cached response stays fresh (in ms)
const CACHE_TTL_MS = 60_000;

interface CacheEntry {
  response: HttpResponse<any>;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry>();

export const cacheInterceptor: HttpInterceptorFn = (req, next) => {
  // any write (post / put / delete) makes the cache stale
  if (req.method !== 'GET') {
    return next(req).pipe(tap(() => cache.clear()));
  }

  // never cache the silent background refreshes
  if (req.headers.has('X-Silent-Loading')) {
    return next(req);
  }

  const key = req.urlWithParams;
  const entry = cache.get(key);
  const isFresh = !!entry && Date.now() < entry.expiresAt;

  // nothing cached yet: normal request, remember the answer
  if (!isFresh) {
    return next(req).pipe(
      tap((event) => {
        if (event instanceof HttpResponse) {
          cache.set(key, {
            response: event.clone(),
            expiresAt: Date.now() + CACHE_TTL_MS,
          });
        }
      })
    );
  }

  // cached: show it instantly, then refresh quietly in the background
  return new Observable<HttpEvent<any>>((subscriber) => {
    subscriber.next(entry!.response.clone());

    const silentRequest = req.clone({
      setHeaders: { 'X-Silent-Loading': 'true' },
    });

    const subscription = next(silentRequest).subscribe({
      next: (event) => {
        if (event instanceof HttpResponse) {
          cache.set(key, {
            response: event.clone(),
            expiresAt: Date.now() + CACHE_TTL_MS,
          });
          subscriber.next(event.clone());
        }
      },
      error: () => {
        // background refresh failed: keep showing the cached data
        if (!subscriber.closed) subscriber.complete();
      },
      complete: () => subscriber.complete(),
    });

    return () => subscription.unsubscribe();
  });
};

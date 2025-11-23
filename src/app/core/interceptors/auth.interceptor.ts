import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // During SSR, window/localStorage are not available.
  if (typeof window === 'undefined') {
    return next(req);
  }

  const token = window.localStorage.getItem('access_token');

  if (!token) {
    return next(req);
  }

  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  const router = inject(Router);
  const meBusinessPath = '/user-service/api/users/me/business';
  const isBusinessCheck = authReq.url.includes(meBusinessPath);

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== 401) {
        return throwError(() => error);
      }

      if (isBusinessCheck) {
        try {
          window.localStorage.removeItem('access_token');
        } catch {}
        router.navigate(['/login']);
        return throwError(() => error);
      }

      const meBusinessUrl = `${environment.apiBaseUrl}${meBusinessPath}`;
      const checkReq = authReq.clone({
        method: 'GET',
        url: meBusinessUrl,
      });

      return next(checkReq).pipe(
        catchError((innerError: HttpErrorResponse) => {
          if (innerError.status === 401) {
            try {
              window.localStorage.removeItem('access_token');
            } catch {}
            router.navigate(['/login']);
          }
          return throwError(() => error);
        }),
        switchMap(() => throwError(() => error)),
      );
    }),
  );
};

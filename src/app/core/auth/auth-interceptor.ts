import { HttpErrorResponse, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth';
import { catchError, switchMap, throwError } from 'rxjs';
import { RefreshResponseType } from '../../../types/refresh-response.type';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const tokens = authService.getTokens();

  const handle401Error = (req: HttpRequest<any>, next: HttpHandlerFn) => {   
    return authService.refreshTokens()
      .pipe(
        switchMap((result: RefreshResponseType) => {
          if (result && !result.error && result.accessToken && result.refreshToken) {
            authService.setTokens(result.accessToken, result.refreshToken);
            const authReq = req.clone({
              headers: req.headers.set('x-access-token', result.accessToken)
            });
            return next(authReq)
          } else {
            return throwError(() => new Error('Repeat request error'));
          };
        }),
        catchError(error => {          
          authService.removeTokens();
          authService.removeUser();
          router.navigate(['/']);
          return throwError(() => error);
        })
      )
  };

  if (tokens.accessToken) {
    const authReq = req.clone({
      headers: req.headers.set('x-access-token', tokens.accessToken)
    });
    return next(authReq)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          if (error.status === 401 && !authReq.url.includes('/login') && !authReq.url.includes('/refersh')) {
            return handle401Error(authReq, next);
          }
          return throwError(() => error);
        })
      );
  }
  return next(req);
};
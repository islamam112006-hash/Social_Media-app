import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (request, nextHandler) => {
  const authToken = localStorage.getItem('token');

  // If no token, pass the request as-is (login/register calls)
  if (!authToken) return nextHandler(request);

  // Clone the request and add the token header
  const authenticatedRequest = request.clone({
    setHeaders: { token: authToken },
  });

  return nextHandler(authenticatedRequest);
};

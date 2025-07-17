import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserService } from './services/user.service';

@Injectable()
export class UserInterceptor implements HttpInterceptor {
  constructor(private userService: UserService) {}
// user.interceptor.ts

intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
  const token = this.userService.getToken();
  console.log(token)
  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
      
    });
    console.log('Token used in request:', token);
    return next.handle(cloned);
  }
  return next.handle(req);
}


}

import { TestBed } from '@angular/core/testing';
import { HTTP_INTERCEPTORS, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { of } from 'rxjs';

import { UserInterceptor } from './user.interceptor';
import { UserService } from './services/user.service';

describe('UserInterceptor', () => {
  let interceptor: UserInterceptor;
  let userServiceSpy: jasmine.SpyObj<UserService>;

  beforeEach(() => {
    // create a fake UserService with a getToken spy
    const spy = jasmine.createSpyObj('UserService', ['getToken']);

    TestBed.configureTestingModule({
      providers: [
        UserInterceptor,
        { provide: UserService, useValue: spy }
      ]
    });

    interceptor      = TestBed.inject(UserInterceptor);
    userServiceSpy   = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });

  it('should add an Authorization header when token exists', () => {
    userServiceSpy.getToken.and.returnValue('ABC123');
    const req = new HttpRequest('GET', '/test');
    const next: HttpHandler = {
      handle: (r: HttpRequest<any>) => {
        expect(r.headers.get('Authorization')).toBe('Bearer ABC123');
        return of({} as HttpEvent<any>);
      }
    };

    interceptor.intercept(req, next).subscribe();
    expect(userServiceSpy.getToken).toHaveBeenCalled();
  });

  it('should not add Authorization header when no token', () => {
    userServiceSpy.getToken.and.returnValue(null);
    const req = new HttpRequest('GET', '/test');
    const next: HttpHandler = {
      handle: (r: HttpRequest<any>) => {
        expect(r.headers.has('Authorization')).toBeFalse();
        return of({} as HttpEvent<any>);
      }
    };

    interceptor.intercept(req, next).subscribe();
  });
});

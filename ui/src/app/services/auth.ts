import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {signinInterface, signupInterface} from '../interface/auth.interface';
import { environment as env } from '../../environments/environment.development';
import {tap} from 'rxjs';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  constructor(private http: HttpClient, private router: Router) {
  }

  createAccount(payload: signupInterface) {
    return this.http.post(env.auth.signUp, payload)
  }

  signIn(payload: signinInterface) {
    return this.http.post(env.auth.signIn, payload).pipe(
      tap((res: any) => {
        if (!res.accessToken) {
          throw new Error('Unauthorized access');
        }
        localStorage.setItem('token', res.accessToken)
      })
    )
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/auth/signin'])
  }
}

import { Routes } from '@angular/router';
import {AppLayout} from './app-layout/app-layout';
import {Auth} from './auth/auth';
import {Signin} from './auth/signin/signin';
import {AuthGuard} from './auth/auth-guard';

export const routes: Routes = [
  {
    path: 'auth',
    component: Auth,
    children: [
      {
        path: 'signin',
        loadComponent: () => import('./auth/signin/signin').then(m => Signin)
      },
      {
        path: 'signup',
        loadComponent: () => import('./auth/signup/signup').then(m => m.Signup)
      }
    ]
  },
  {
    path: '',
    component: AppLayout,
    canActivate: [AuthGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./app-layout/introduction/introduction').then(m => m.Introduction)
      },
      {
        path: 'story/:storyId',
        loadComponent: () => import('./app-layout/editor/editor').then(m => m.Editor)
      }
    ]
  }
];

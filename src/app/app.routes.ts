import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    title: 'Dashboard | Study Buddy',
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'tasks',
    title: 'Tasks | Study Buddy',
    loadComponent: () => import('./pages/tasks/tasks').then((m) => m.Tasks),
  },
  {
    path: 'tests',
    title: 'Tests | Study Buddy',
    loadComponent: () => import('./pages/tests/tests').then((m) => m.Tests),
  },
  { path: '**', redirectTo: 'dashboard' },
];
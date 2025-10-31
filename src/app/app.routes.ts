import { Routes } from '@angular/router';
import { ROUTES_CONFIG } from './config/routes.config';
import { NotFound } from './views/not-found/not-found';
import { Home } from './views/home/home';

export const routes: Routes = [
  {
    path: ROUTES_CONFIG['HOME'].path,
    component: Home,
    title: ROUTES_CONFIG['HOME'].title,
  },
  {
    path: ROUTES_CONFIG['TODOS'].path,
    loadComponent: () =>
      import('./views/todos/components/todos-page/todos-page').then((m) => m.TodosPage),
    title: ROUTES_CONFIG['TODOS'].title,
  },
  { path: '**', component: NotFound },
];

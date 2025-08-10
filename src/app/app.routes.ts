import { Routes } from '@angular/router';
import { BookListPage } from './pages/book-list/book-list.page';

export const routes: Routes = [
  
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then( m => m.LoginPage)
  },

   {
    path: 'book-list',
    loadComponent: () => import('./pages/book-list/book-list.page').then( m => m.BookListPage)
  },



   {
    path: 'book-details',
    loadComponent: () => import('./pages/book-details/book-details.page').then( m => m.BookDetailsPage)
  },

];

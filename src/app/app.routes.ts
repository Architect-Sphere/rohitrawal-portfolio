import { Routes } from '@angular/router';
import { HomePage } from './home-page';
import { BlogPage } from './blog-page';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Rohit Rawal | Principal Software Engineer' },
  { path: 'blog', component: BlogPage, title: 'Technical Blog | Rohit Rawal' },
  { path: 'blog/:slug', component: BlogPage },
  { path: '**', redirectTo: '' }
];

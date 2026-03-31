import { Routes } from '@angular/router';
import { NewsList } from './features/news-list/news-list';
import { NewsDetails } from './features/news-details/news-details';
import { NotFound } from './core/not-found/not-found';

export const routes: Routes = [

  { 
    path: '', 
    redirectTo: 'news', 
    pathMatch: 'full' 
  },
  
  { 
    path: 'news', 
    component: NewsList 
  },
  
  { 
    path: 'news/:id', 
    component: NewsDetails 
  },
  
  { 
    path: '**', 
    component: NotFound 
  }
];
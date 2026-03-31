import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';


import { Header } from './core/header/header';
import { Footer } from './core/footer/footer';
import { NewsList } from './features/news-list/news-list'; 
@Component({
  selector: 'news-root',
  standalone: true,
 
  imports: [
    RouterOutlet, 
    Header, 
    Footer, 
    NewsList 
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'it-news-app';
}
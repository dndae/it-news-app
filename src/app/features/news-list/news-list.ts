import { Component } from '@angular/core';
import { NewsCard } from '../../shared/components/news-card/news-card'; 
import { NEWS_DATA } from '../../shared/models/mock-data';
import { NewsItem } from '../../shared/models/news';

@Component({
  selector: 'news-list',
  standalone: true,
  imports: [NewsCard], 
  templateUrl: './news-list.html',
  styleUrl: './news-list.css'
})
export class NewsList {
  public newsItems: NewsItem[] = NEWS_DATA;
}
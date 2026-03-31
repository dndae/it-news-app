import { Injectable } from '@angular/core';
import { NEWS_DATA } from '../models/mock-data';
import { NewsItem, NewsCategory } from '../models/news';

@Injectable({
  providedIn: 'root' 
})
export class NewsService {
  
  private _newsItems: NewsItem[] = NEWS_DATA;

  
  getAllNews(): NewsItem[] {
    return [...this._newsItems];
  }

  
  deleteNews(id: number): void {
    this._newsItems = this._newsItems.filter(item => item.id !== id);
  }

  
  filterNews(query: string, category: string): NewsItem[] {
    return this._newsItems.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === 'Всі категорії' || item.category === category;
      return matchesSearch && matchesCategory;
    });
  }
}
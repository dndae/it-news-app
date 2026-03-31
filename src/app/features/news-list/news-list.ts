import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
// Обов'язково імпортуємо AsyncPipe та Observable!
import { AsyncPipe } from '@angular/common'; 
import { Observable } from 'rxjs';

import { NewsCard } from '../../shared/components/news-card/news-card';
import { NewsItem, NewsCategory } from '../../shared/models/news';
import { NewsService } from '../../shared/services/news';

@Component({
  selector: 'news-list',
  standalone: true,
  // Додаємо AsyncPipe в imports
  imports: [NewsCard, FormsModule, AsyncPipe], 
  templateUrl: './news-list.html',
  styleUrl: './news-list.css'
})
export class NewsList implements OnInit {
  private newsService = inject(NewsService);

  // Змінна для потоку 
  public news$!: Observable<NewsItem[]>; 
  
  public searchQuery: string = '';
  public selectedCategory: string = 'Всі категорії';
  public categories: string[] = ['Всі категорії', ...Object.values(NewsCategory)];

  ngOnInit(): void {
    // Просто підключаємо нашу змінну до потоку з сервісу 
    this.news$ = this.newsService.items$;
  }

  // Викликається з HTML 
  onFilterChange(): void {
    this.newsService.updateFilters({
      query: this.searchQuery,
      category: this.selectedCategory
    });
  }

  handleCardAction(id: number): void {
    if (confirm('Ви впевнені, що хочете видалити цю новину?')) {
      this.newsService.deleteNews(id);
    }
  }

  resetFilters(searchInput: HTMLInputElement): void {
    this.searchQuery = '';
    this.selectedCategory = 'Всі категорії';
    this.onFilterChange(); // Оновлюємо потік
    searchInput.focus();
  }
}
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewsCard } from '../../shared/components/news-card/news-card';
import { NewsItem, NewsCategory } from '../../shared/models/news';

import { NewsService } from '../../shared/services/news'; 

@Component({
  selector: 'news-list',
  standalone: true,
  imports: [NewsCard, FormsModule],
  templateUrl: './news-list.html',
  styleUrl: './news-list.css'
})
export class NewsList implements OnInit {
  private newsService = inject(NewsService);

  public filteredNews: NewsItem[] = [];
  public searchQuery: string = '';
  public selectedCategory: string = 'Всі категорії';
  
  public categories: string[] = ['Всі категорії', ...Object.values(NewsCategory)];

  ngOnInit(): void {
    this.refreshList();
  }

  private refreshList(): void {
    this.filteredNews = this.newsService.filterNews(this.searchQuery, this.selectedCategory);
  }

  filterItems(): void {
    this.refreshList(); 
  }

  handleCardAction(id: number): void {
    if (confirm('Ви впевнені, що хочете видалити цю новину?')) {
      this.newsService.deleteNews(id); 
      this.refreshList(); 
    }
  }

  resetFilters(searchInput: HTMLInputElement): void {
    this.searchQuery = '';
    this.selectedCategory = 'Всі категорії';
    this.refreshList();
    searchInput.focus();
  }
}
import { Component } from '@angular/core';
import { NewsCard } from '../../shared/components/news-card/news-card'; 
import { NEWS_DATA } from '../../shared/models/mock-data';
import { NewsItem, NewsCategory } from '../../shared/models/news';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'news-list',
  standalone: true,
  imports: [NewsCard, FormsModule], // 
  templateUrl: './news-list.html',
  styleUrl: './news-list.css'
})
export class NewsList {
  public allNews: NewsItem[] = NEWS_DATA;

  public filteredNews: NewsItem[] = [...this.allNews];

  public searchQuery: string = '';
  public selectedCategory: string = 'Всі категорії';

  public categories: string[] = ['Всі категорії', ...Object.values(NewsCategory)];

  filterItems() {
    this.filteredNews = this.allNews.filter(item => {
      
      const matchesSearch = item.title.toLowerCase().includes(this.searchQuery.toLowerCase());
      
      
      const matchesCategory = this.selectedCategory === 'Всі категорії' || item.category === this.selectedCategory;

      
      return matchesSearch && matchesCategory;
    });
  }

  resetFilters(searchInput: HTMLInputElement) {
    this.searchQuery = '';
    this.selectedCategory = 'Всі категорії';
    this.filterItems(); 
    

    searchInput.focus(); 
  }

  handleCardAction(id: number) {
    alert(`Ви обрали новину номер: ${id}.`);
  }
}
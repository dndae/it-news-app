import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; 
import { Observable } from 'rxjs';
import { NewsItem } from '../../shared/models/news';
import { NewsService } from '../../shared/services/news';

@Component({
  selector: 'app-news-details',
  standalone: true,
  imports: [CommonModule, RouterLink], 
  templateUrl: './news-details.html',  
  styleUrl: './news-details.css'       
})
export class NewsDetails implements OnInit {
  
  @Input() id!: string; 
  
  private newsService = inject(NewsService);
  public product$!: Observable<NewsItem | undefined>;

  ngOnInit(): void {
    
    this.product$ = this.newsService.getById(this.id);
  }
}
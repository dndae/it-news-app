
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsItem } from '../../models/news';

@Component({
  selector: 'news-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news-card.html',
  styleUrl: './news-card.css'
})
export class NewsCard {
  @Input({ required: true }) item!: NewsItem;

  
  @Output() cardAction = new EventEmitter<number>();

 
  onActionClick() {

    this.cardAction.emit(this.item.id);
  }
}
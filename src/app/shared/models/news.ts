// src/app/shared/models/news.ts

export enum NewsCategory {
  Software = 'Програмне забезпечення',
  Hardware = 'Залізо',
  AI = 'Штучний інтелект',
  Security = 'Кібербезпека',
  Itcompanies = 'ІТ-компанії',
  Games = 'Ігри'
}

export interface Author {
  name: string;
  avatarUrl: string;
}

export interface NewsItem {
  id: number;
  title: string;
  description: string;
  content: string;
  imageUrl: string;
  price: number; 
  publishedDate: Date;
  category: NewsCategory;
  tags: string[];
  isTrending?: boolean;
  author?: Author;
}

export enum NewsStatus {
  Draft = 'Чернетка',
  Published = 'Опубліковано',
  Archived = 'Архівовано'
}

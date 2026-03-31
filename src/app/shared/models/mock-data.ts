// src/app/shared/mock-data.ts
import { NewsItem, NewsCategory } from './news';

export const NEWS_DATA: NewsItem[] = [
  {
    id: 1,
    title: 'Angular 19: Що нового?',
    description: 'Огляд найсвіжіших оновлень популярного фреймворку.',
    content: 'Повний текст статті про Angular...',
    imageUrl: 'https://picsum.photos/id/1/400/250',
    price: 0,
    publishedDate: new Date('2026-03-15'),
    category: NewsCategory.Software,
    tags: ['Angular', 'TypeScript', 'Web'],
    author: { name: 'Олексій Техно', avatarUrl: 'https://i.pravatar.cc/150?u=1' }
  },
  {
    id: 2,
    title: 'Новий процесор від Intel',
    description: 'Революційна архітектура, що змінює правила гри.',
    content: 'Детальний розбір характеристик...',
    imageUrl: 'https://picsum.photos/id/2/400/250',
    price: 5.99,
    publishedDate: new Date('2026-03-20'),
    category: NewsCategory.Hardware,
    tags: ['Intel', 'CPU', 'Hardware'],
    author: { name: 'Марія Залізна', avatarUrl: 'https://i.pravatar.cc/150?u=2' }
  },
  {
    id: 3,
    title: 'Today we are laying off over 1000 Epic employees.',
    description: 'mass layoffs in the company',
    content: 'This note was sent to Epic employees today:',
    imageUrl: 'https://fastly.picsum.photos/id/22/367/267.jpg?hmac=YbcBwpRX0XOz9EWoQod59ulBNUEf18kkyqFq0Mikv6c',
    price: 0,
    publishedDate: new Date('2026-03-15'),
    category: NewsCategory.Itcompanies,
    tags: ['EpicGames', 'Company', 'Software'],
    author: { name: 'Islam Husseien', avatarUrl: 'https://i.pravatar.cc/400?img=59' }
  },
  {
    id: 4,
    title: 'Перше сюжетне доповнення гри S.T.A.L.K.E.R. 2: Heart of Chornobyl',
    description: 'GSC Game World анонсувала DLC «Ціна надії»',
    content: 'Гравці знову діятимуть за Скіфа...:',
    imageUrl: 'https://fastly.picsum.photos/id/59/2464/1632.jpg?hmac=uTfe6jCzLvCzANvJgtpo-a0fKhO8BvjpwLNYX3lqx_Q',
    price: 2.99,
    publishedDate: new Date('2026-03-28'),
    category: NewsCategory.Games,
    tags: ['Games', 'Company', 'Ukranian'],
    author: { name: 'Леонід Родін', avatarUrl: 'https://i.pravatar.cc/400?img=68' }
  },
];
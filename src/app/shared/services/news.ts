import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { NEWS_DATA } from '../models/mock-data';
import { NewsItem } from '../models/news';
import { FilterOptions } from '../models/filter-options';

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  // Наша "База даних"
  private _allItems: NewsItem[] = NEWS_DATA;

  // 1. BehaviorSubject для СТАНУ СПИСКУ (починається з пустого масиву)
  private itemsSubject$ = new BehaviorSubject<NewsItem[]>([]);
  // Публічний потік тільки для читання (щоб компоненти не могли зробити .next())
  public items$: Observable<NewsItem[]> = this.itemsSubject$.asObservable();

  // 2. BehaviorSubject для СТАНУ ФІЛЬТРІВ
  private filterSubject$ = new BehaviorSubject<FilterOptions>({
    query: '',
    category: 'Всі категорії'
  });

  constructor() {
    // Етап 1: Імітація завантаження з сервера (затримка 1 секунда)
    of(this._allItems).pipe(delay(1000)).subscribe(data => {
      this.itemsSubject$.next(data); // Віддаємо дані в потік списку
      this.initReactivity();         // Запускаємо слухач фільтрів
    });
  }


  private initReactivity(): void {
    this.filterSubject$.pipe(
      debounceTime(500), // Чекаємо 0.5с після останнього натискання клавіші
      distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr)), // Ігноруємо, якщо фільтр не змінився
      map(options => {
        // Логіка фільтрації з ПР №4
        return this._allItems.filter(item => {
          const matchesQuery = item.title.toLowerCase().includes(options.query.toLowerCase());
          const matchesCategory = options.category === 'Всі категорії' || item.category === options.category;
          return matchesQuery && matchesCategory;
        });
      })
    ).subscribe(filteredResult => {
      // Сповіщаємо всіх підписників про новий (відфільтрований) список!
      this.itemsSubject$.next(filteredResult);
    });
  }

  // Метод, який компонент викликає при введенні тексту
  updateFilters(options: FilterOptions): void {
    this.filterSubject$.next(options);
  }

  // Етап 2.3: Оновлене видалення
  deleteNews(id: number): void {
    // Видаляємо з "Бази даних"
    this._allItems = this._allItems.filter(item => item.id !== id);
    // Проштовхуємо поточне значення фільтра ще раз, щоб список перемалювався без видаленого елемента
    this.filterSubject$.next(this.filterSubject$.getValue());
  }

  getById(id: number | string): Observable<NewsItem | undefined> {
    const numericId = Number(id); 
    const foundItem = this._allItems.find(item => item.id === numericId);
    
    return of(foundItem).pipe(delay(1000)); 
  }
}

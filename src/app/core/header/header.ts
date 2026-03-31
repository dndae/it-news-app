import { Component } from '@angular/core';
import { AppInfo } from '../../shared/models/appInfo';

@Component({
  selector: 'news-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  // Вот она, та самая переменная, которую потерял HTML!
  public headerConfig: AppInfo = {
    title: 'Новини ІТ-індустрії',
    year: 2026
  };
}
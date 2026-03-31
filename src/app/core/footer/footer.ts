import { Component } from '@angular/core';
import { AppInfo } from '../../shared/models/appInfo';

@Component({
  selector: 'news-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html', 
  styleUrl: './footer.css'      
})
export class Footer {
  public footerConfig: AppInfo;

  constructor() {
    this.footerConfig = {
      title: 'Новини ІТ-індустрії',
      year: new Date().getFullYear() 
    };
  }
}
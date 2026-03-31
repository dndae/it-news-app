import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]', 
  standalone: true
})
export class HighlightDirective {
  @Input() appHighlightColor = '#f8f9fa'; 

  @HostBinding('style.backgroundColor') backgroundColor!: string;
  @HostBinding('style.transform') transform!: string;
  @HostBinding('style.transition') transition = 'all 0.3s ease';

  @HostListener('mouseenter') onMouseEnter() {
    this.backgroundColor = this.appHighlightColor;
    this.transform = 'scale(1.02)';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.backgroundColor = 'transparent';
    this.transform = 'scale(1)';
  }
}
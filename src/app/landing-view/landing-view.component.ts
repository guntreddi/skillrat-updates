import { Component, AfterViewInit, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing-view',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './landing-view.component.html',
})
export class LandingViewComponent implements AfterViewInit {
  private readonly isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      return;
    }
    this.handleScrollAnimation();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!this.isBrowser) {
      return;
    }
    this.handleScrollAnimation();
  }

  private handleScrollAnimation(): void {
    if (!this.isBrowser) {
      return;
    }
    const elements = document.querySelectorAll<HTMLElement>('.scroll-reveal');
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const inView = rect.top <= viewportHeight - 100;
      if (inView) {
        el.classList.add('active');
      }
    });
  }
}

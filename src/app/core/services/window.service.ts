import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class WindowService {
  getOrigin(): string {
    if (typeof window === 'undefined') {
      return '';
    }
    return window.location.origin;
  }

  open(url: string, target: string = '_blank'): void {
    if (typeof window !== 'undefined') {
      window.open(url, target);
    }
  }
}

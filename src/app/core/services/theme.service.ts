import { Injectable } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private current: ThemeMode = 'light';

  constructor() {
    this.initFromStorage();
  }

  private applyTheme(theme: ThemeMode): void {
    this.current = theme;
    if (typeof document !== 'undefined') {
      document.body.setAttribute('data-theme', theme);
    }
    try {
      localStorage.setItem('skillrat-theme', theme);
    } catch {
      // ignore storage errors
    }
  }

  private initFromStorage(): void {
    try {
      const stored = localStorage.getItem('skillrat-theme');
      if (stored === 'dark' || stored === 'light') {
        this.applyTheme(stored);
        return;
      }
    } catch {
      // ignore
    }
    this.applyTheme('light');
  }

  toggleTheme(): void {
    const next: ThemeMode = this.current === 'dark' ? 'light' : 'dark';
    this.applyTheme(next);
  }

  // Exposed for APP_INITIALIZER or other callers that need to ensure
  // the correct theme is applied as early as possible.
  initTheme(): void {
    this.initFromStorage();
  }

  get currentTheme(): ThemeMode {
    return this.current;
  }

  get isDark(): boolean {
    return this.current === 'dark';
  }
}

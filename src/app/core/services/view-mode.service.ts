import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ViewMode = 'admin' | 'employee';

@Injectable({ providedIn: 'root' })
export class ViewModeService {
  private readonly modeSubject = new BehaviorSubject<ViewMode>('admin');
  readonly mode$ = this.modeSubject.asObservable();

  get current(): ViewMode {
    return this.modeSubject.value;
  }

  setMode(mode: ViewMode): void {
    this.modeSubject.next(mode);
  }

  toggle(): void {
    this.modeSubject.next(this.modeSubject.value === 'admin' ? 'employee' : 'admin');
  }
}

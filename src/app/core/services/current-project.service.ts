import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ProjectResponse } from './project.service';

@Injectable({ providedIn: 'root' })
export class CurrentProjectService {
  private currentProjectSubject = new BehaviorSubject<ProjectResponse | null>(null);

  readonly currentProject$ = this.currentProjectSubject.asObservable();

  setCurrentProject(project: ProjectResponse | null): void {
    this.currentProjectSubject.next(project);
  }

  getCurrentProject(): ProjectResponse | null {
    return this.currentProjectSubject.value;
  }
}

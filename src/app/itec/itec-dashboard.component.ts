import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjectService, ProjectResponse } from '../core/services/project.service';

type TaskTemplateType = 'SCRUM' | 'KANBAN';

@Component({
  selector: 'app-itec-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 space-y-4">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h1 class="text-xl font-semibold text-neutral-900">ITec Board</h1>
          <p class="text-sm text-neutral-500 mt-1">
            Overview of task management for the selected project.
          </p>
        </div>
        <div class="flex items-center gap-3">
          <div *ngIf="selectedTemplate" class="flex items-center gap-2">
            <span class="text-[11px] text-neutral-500">Task template</span>
            <span
              class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-primary-50 text-primary-700"
            >
              {{ selectedTemplate === 'SCRUM' ? 'Scrum' : 'Kanban' }}
            </span>
          </div>
          <button
            type="button"
            class="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-lg border border-neutral-200 text-neutral-700 hover:bg-neutral-50"
            (click)="openSettingsModal()"
          >
            <i class="fa-solid fa-gear mr-2 text-[11px]"></i>
            Settings
          </button>
        </div>
      </div>

      <div
        class="bg-white rounded-2xl border border-neutral-100 shadow-subtle p-6 text-sm text-neutral-600"
      >
        <p>
          This is a placeholder dashboard for the ITec Board. You can extend this
          with task metrics, charts, and summaries similar to ITSM.
        </p>
      </div>
    </div>

    <!-- Task template selection modal -->
    <div
      *ngIf="showTemplateModal"
      class="fixed inset-0 z-40 flex items-center justify-center bg-black/40"
    >
      <div
        class="bg-white rounded-2xl shadow-subtle border border-neutral-100 w-full max-w-md"
      >
        <div
          class="px-5 py-3 border-b border-neutral-100 flex items-center justify-between"
        >
          <div>
            <h3 class="text-sm font-semibold text-neutral-800">
              Choose task management template
            </h3>
            <p class="text-[11px] text-neutral-500 mt-0.5">
              Select how you want to organise tasks for this project. You can
              change this later if needed.
            </p>
          </div>
        </div>
        <div class="px-5 py-4 space-y-3 text-sm">
          <button
            type="button"
            class="w-full flex items-center justify-between px-4 py-3 border border-neutral-200 rounded-xl hover:border-primary-300 hover:bg-primary-50/40"
            (click)="selectTemplate('SCRUM')"
          >
            <div class="text-left">
              <p class="text-sm font-medium text-neutral-900">Scrum</p>
              <p class="text-[11px] text-neutral-500">
                Iteration-based planning with sprints and backlogs.
              </p>
            </div>
            <i class="fa-solid fa-arrow-right text-xs text-neutral-400"></i>
          </button>
          <button
            type="button"
            class="w-full flex items-center justify-between px-4 py-3 border border-neutral-200 rounded-xl hover:border-primary-300 hover:bg-primary-50/40"
            (click)="selectTemplate('KANBAN')"
          >
            <div class="text-left">
              <p class="text-sm font-medium text-neutral-900">Kanban</p>
              <p class="text-[11px] text-neutral-500">
                Continuous flow with columns like To Do, In Progress, Done.
              </p>
            </div>
            <i class="fa-solid fa-arrow-right text-xs text-neutral-400"></i>
          </button>
        </div>
      </div>
    </div>

  `,
})
export class ItecDashboardComponent implements OnInit {
  projectId: string | null = null;
  selectedTemplate: TaskTemplateType | null = null;
  showTemplateModal = false;
  projectName: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private projectService: ProjectService,
  ) {}

  ngOnInit(): void {
    this.projectId = this.route.snapshot.queryParamMap.get('projectId');

    if (!this.projectId) {
      return;
    }

    this.loadProjectName(this.projectId);

    const stored = this.getStoredTemplate(this.projectId);
    if (stored) {
      this.selectedTemplate = stored;
    } else {
      this.showTemplateModal = true;
    }
  }

  selectTemplate(template: TaskTemplateType): void {
    if (!this.projectId) {
      return;
    }

    this.selectedTemplate = template;
    this.storeTemplate(this.projectId, template);
    this.showTemplateModal = false;
  }

  openSettingsModal(): void {
    // Re-open the template selector so the user can change Scrum/Kanban
    this.showTemplateModal = true;
  }

  private getStoredTemplate(projectId: string): TaskTemplateType | null {
    try {
      const key = this.buildStorageKey(projectId);
      const raw = localStorage.getItem(key);
      if (raw === 'SCRUM' || raw === 'KANBAN') {
        return raw;
      }
      return null;
    } catch {
      return null;
    }
  }

  private storeTemplate(projectId: string, template: TaskTemplateType): void {
    try {
      const key = this.buildStorageKey(projectId);
      localStorage.setItem(key, template);
    } catch {
      // ignore storage errors
    }
  }

  private buildStorageKey(projectId: string): string {
    return `itec_task_template_${projectId}`;
  }

  private loadProjectName(projectId: string): void {
    this.projectService.getProjectById(projectId).subscribe({
      next: (project: ProjectResponse) => {
        this.projectName = project?.name || null;
      },
      error: () => {
        this.projectName = null;
      },
    });
  }
}

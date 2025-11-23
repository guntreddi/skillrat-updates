import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface ItecReleaseRow {
  version: string;
  status: 'Planned' | 'In progress' | 'Released';
  progress: number;
  startDate: string;
  releaseDate: string;
}

@Component({
  selector: 'app-itec-releases',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 space-y-4">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h1 class="text-xl font-semibold text-neutral-900">Releases</h1>
          <p class="text-sm text-neutral-500 mt-1">
            Versions and release timelines for this project.
          </p>
        </div>
        <button
          type="button"
          class="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-lg bg-primary text-white hover:bg-primary-700 shadow-subtle"
        >
          <i class="fa-solid fa-plus mr-2 text-[10px]"></i>
          Create version
        </button>
      </div>

      <div class="bg-white rounded-2xl border border-neutral-100 shadow-subtle">
        <table class="min-w-full divide-y divide-neutral-100 text-sm">
          <thead class="bg-neutral-50">
            <tr>
              <th class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                Version
              </th>
              <th class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                Status
              </th>
              <th class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                Progress
              </th>
              <th class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                Start date
              </th>
              <th class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                Release date
              </th>
              <th class="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody class="divide-y divide-neutral-100">
            <tr *ngFor="let row of rows" class="hover:bg-neutral-50">
              <td class="px-6 py-3 text-sm text-neutral-900">
                {{ row.version }}
              </td>
              <td class="px-6 py-3 text-sm">
                <span
                  class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium"
                  [ngClass]="{
                    'bg-amber-50 text-amber-700': row.status === 'Planned',
                    'bg-primary-50 text-primary-700': row.status === 'In progress',
                    'bg-emerald-50 text-emerald-700': row.status === 'Released'
                  }"
                >
                  {{ row.status }}
                </span>
              </td>
              <td class="px-6 py-3 text-sm text-neutral-800">
                <div class="flex items-center gap-2">
                  <div class="flex-1 h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      class="h-full bg-primary rounded-full"
                      [style.width.%]="row.progress"
                    ></div>
                  </div>
                  <span class="text-xs text-neutral-500">{{ row.progress }}%</span>
                </div>
              </td>
              <td class="px-6 py-3 text-sm text-neutral-800">
                {{ row.startDate }}
              </td>
              <td class="px-6 py-3 text-sm text-neutral-800">
                {{ row.releaseDate }}
              </td>
              <td class="px-6 py-3 text-right">
                <button
                  type="button"
                  class="inline-flex items-center justify-center w-7 h-7 rounded-lg hover:bg-neutral-100 text-neutral-500"
                >
                  <i class="fa-solid fa-ellipsis"></i>
                </button>
              </td>
            </tr>
            <tr *ngIf="rows.length === 0">
              <td colspan="6" class="px-6 py-4 text-xs text-neutral-500">
                No releases created yet.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class ItecReleasesComponent {
  rows: ItecReleaseRow[] = [
    {
      version: 'v1.0.0',
      status: 'Released',
      progress: 100,
      startDate: '2025-01-05',
      releaseDate: '2025-02-15',
    },
    {
      version: 'v1.1.0',
      status: 'In progress',
      progress: 65,
      startDate: '2025-03-01',
      releaseDate: '2025-04-10',
    },
    {
      version: 'v1.2.0',
      status: 'Planned',
      progress: 10,
      startDate: '2025-05-01',
      releaseDate: '2025-06-30',
    },
  ];
}

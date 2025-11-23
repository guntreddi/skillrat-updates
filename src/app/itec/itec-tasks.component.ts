import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface ItecTaskRow {
  id: string;
  title: string;
  assignee: string;
  status: string;
}

@Component({
  selector: 'app-itec-tasks',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 space-y-4">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h1 class="text-xl font-semibold text-neutral-900">Task management</h1>
          <p class="text-sm text-neutral-500 mt-1">
            Sample list of tasks for the ITec Board.
          </p>
        </div>
      </div>
      <div class="bg-white rounded-2xl border border-neutral-100 shadow-subtle">
        <table class="min-w-full divide-y divide-neutral-100 text-sm">
          <thead class="bg-neutral-50">
            <tr>
              <th class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                ID
              </th>
              <th class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                Title
              </th>
              <th class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                Assignee
              </th>
              <th class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                Status
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-neutral-100">
            <tr *ngFor="let row of rows" class="hover:bg-neutral-50">
              <td class="px-6 py-3 text-sm text-neutral-900">
                {{ row.id }}
              </td>
              <td class="px-6 py-3 text-sm text-neutral-800">
                {{ row.title }}
              </td>
              <td class="px-6 py-3 text-sm text-neutral-800">
                {{ row.assignee }}
              </td>
              <td class="px-6 py-3 text-sm text-neutral-800">
                {{ row.status }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class ItecTasksComponent {
  rows: ItecTaskRow[] = [
    { id: 'TASK-101', title: 'Design landing page', assignee: 'Alice', status: 'In progress' },
    { id: 'TASK-102', title: 'Implement login flow', assignee: 'Bob', status: 'Open' },
    { id: 'TASK-103', title: 'Write unit tests', assignee: 'Carol', status: 'In review' },
  ];
}

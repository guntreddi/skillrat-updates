import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface ItecTeamRow {
  name: string;
  members: number;
}

@Component({
  selector: 'app-itec-teams',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 space-y-4">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h1 class="text-xl font-semibold text-neutral-900">Teams</h1>
          <p class="text-sm text-neutral-500 mt-1">
            Sample teams under the ITec Board.
          </p>
        </div>
      </div>
      <div class="bg-white rounded-2xl border border-neutral-100 shadow-subtle">
        <table class="min-w-full divide-y divide-neutral-100 text-sm">
          <thead class="bg-neutral-50">
            <tr>
              <th class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                Team
              </th>
              <th class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                Members
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-neutral-100">
            <tr *ngFor="let row of rows" class="hover:bg-neutral-50">
              <td class="px-6 py-3 text-sm text-neutral-900">
                {{ row.name }}
              </td>
              <td class="px-6 py-3 text-sm text-neutral-800">
                {{ row.members }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class ItecTeamsComponent {
  rows: ItecTeamRow[] = [
    { name: 'Frontend squad', members: 5 },
    { name: 'Backend squad', members: 4 },
    { name: 'QA squad', members: 3 },
  ];
}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
 
interface TimeEntryEntry {
  wbsCode: string | null;
  wbsLabel: string;
  time: string;
  hours: number | null;
  description: string;
}

interface TimeEntryDay {
  date: string; // ISO string YYYY-MM-DD
  label: string; // e.g. Mon 10
  entries: TimeEntryEntry[];
}

@Component({
  selector: 'app-time-entry-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './time-entry-view.component.html',
})
export class TimeEntryViewComponent {
  // ISO week anchor: we keep a reference date and derive the Monday-Sunday range
  referenceDate = new Date();

  // Simple static WBS list for now; can be replaced with API data later
  availableWbs = [
    { code: 'WBS-PHX-DEV', label: 'Phoenix - Development' },
    { code: 'WBS-PHX-QA', label: 'Phoenix - QA & Testing' },
    { code: 'WBS-OPS-BAU', label: 'Operations - BAU Support' },
  ];

  // Days in the current week (Monday-Sunday), each with its own list of entries
  days: TimeEntryDay[] = [];

  // Persisted draft state (in-memory for now); keyed by week key
  private drafts = new Map<string, TimeEntryDay[]>();

  constructor() {
    this.loadDraftForWeek();
  }

  get weekLabel(): string {
    if (!this.days || this.days.length === 0) {
      const start = this.getWeekStart(this.referenceDate);
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      const startStrFallback = start.toLocaleDateString(undefined, {
        day: '2-digit',
        month: 'short',
      });
      const endStrFallback = end.toLocaleDateString(undefined, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      return `${startStrFallback} - ${endStrFallback}`;
    }

    const start = new Date(this.days[0].date);
    const end = new Date(this.days[this.days.length - 1].date);
    const startStr = start.toLocaleDateString(undefined, {
      day: '2-digit',
      month: 'short',
    });
    const endStr = end.toLocaleDateString(undefined, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    return `${startStr} - ${endStr}`;
  }

  get weekKey(): string {
    const start = this.getWeekStart(this.referenceDate);
    return start.toISOString().slice(0, 10); // YYYY-MM-DD for Monday
  }

  private getWeekStart(date: Date): Date {
    const d = new Date(date);
    const day = d.getDay();
    const diff = (day === 0 ? -6 : 1) - day; // Monday as first day
    d.setDate(d.getDate() + diff);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  navigateWeek(offset: number): void {
    const d = new Date(this.referenceDate);
    d.setDate(d.getDate() + offset * 7);
    this.referenceDate = d;
    this.loadDraftForWeek();
  }

  get grandTotal(): number {
    return this.days.reduce((total, day) => total + this.getDayTotal(day), 0);
  }

  saveDraft(): void {
    const clone: TimeEntryDay[] = JSON.parse(JSON.stringify(this.days));
    this.drafts.set(this.weekKey, clone);
    // Later we can show a toast; for now this is silent.
  }

  submit(): void {
    // For now, just reuse draft persistence as a placeholder for submit.
    this.saveDraft();
    // In a real app, this is where we would call an API.
  }

  private loadDraftForWeek(): void {
    const draft = this.drafts.get(this.weekKey);
    if (draft) {
      // Deep clone to decouple reference
      this.days = JSON.parse(JSON.stringify(draft));
      return;
    }

    this.days = this.buildCurrentWeekDays();
  }

  private buildCurrentWeekDays(): TimeEntryDay[] {
    const start = this.getWeekStart(this.referenceDate);
    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const label = d.toLocaleDateString(undefined, {
        weekday: 'short',
        day: '2-digit',
      });
      const iso = d.toISOString().slice(0, 10);
      return {
        date: iso,
        label,
        entries: [],
      } as TimeEntryDay;
    });
  }

  addEntry(dayIndex: number): void {
    const day = this.days[dayIndex];
    if (!day) {
      return;
    }
    const newEntry: TimeEntryEntry = {
      wbsCode: null,
      wbsLabel: '',
      time: '',
      hours: null,
      description: '',
    };
    day.entries = [...day.entries, newEntry];
  }

  removeEntry(dayIndex: number, entryIndex: number): void {
    const day = this.days[dayIndex];
    if (!day) {
      return;
    }
    day.entries = day.entries.filter((_, i) => i !== entryIndex);
  }

  onWbsChange(dayIndex: number, entryIndex: number, code: string | null): void {
    const day = this.days[dayIndex];
    if (!day) {
      return;
    }
    const entry = day.entries[entryIndex];
    if (!entry) {
      return;
    }
    entry.wbsCode = code;
    const meta = this.availableWbs.find((w) => w.code === code);
    entry.wbsLabel = meta ? meta.label : '';
  }

  getDayTotal(day: TimeEntryDay): number {
    return day.entries.reduce((sum, e) => sum + (e.hours || 0), 0);
  }
}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface DesignationRow {
  designation: string;
  band: string;
  resourcesCount: number;
}

@Component({
  selector: 'app-designations-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './designations-view.component.html',
})
export class DesignationsViewComponent {
  bands: string[] = ['All', 'Band 1', 'Band 2', 'Band 3', 'Band 4'];
  selectedBand = 'All';

  rows: DesignationRow[] = [
    { designation: 'Junior Developer', band: 'Band 1', resourcesCount: 8 },
    { designation: 'Developer', band: 'Band 2', resourcesCount: 15 },
    { designation: 'Senior Developer', band: 'Band 3', resourcesCount: 9 },
    { designation: 'Tech Lead', band: 'Band 3', resourcesCount: 4 },
    { designation: 'Engineering Manager', band: 'Band 4', resourcesCount: 2 },
  ];

  // Modal state
  isModalOpen = false;
  mode: 'add' | 'edit' = 'add';
  editingIndex: number | null = null;
  form: DesignationRow = {
    designation: '',
    band: 'Band 1',
    resourcesCount: 0,
  };

  get filteredRows(): DesignationRow[] {
    if (this.selectedBand === 'All') {
      return this.rows;
    }
    return this.rows.filter((r) => r.band === this.selectedBand);
  }

  openAddModal(): void {
    this.mode = 'add';
    this.editingIndex = null;
    this.form = {
      designation: '',
      band: 'Band 1',
      resourcesCount: 0,
    };
    this.isModalOpen = true;
  }

  openEditModal(index: number): void {
    this.mode = 'edit';
    this.editingIndex = index;
    const row = this.rows[index];
    this.form = { ...row };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  saveDesignation(): void {
    const trimmedName = this.form.designation.trim();
    if (!trimmedName) {
      return;
    }

    const normalizedResources = Number.isFinite(this.form.resourcesCount)
      ? Math.max(0, this.form.resourcesCount)
      : 0;

    const payload: DesignationRow = {
      designation: trimmedName,
      band: this.form.band,
      resourcesCount: normalizedResources,
    };

    if (this.mode === 'add') {
      this.rows = [payload, ...this.rows];
    } else if (this.mode === 'edit' && this.editingIndex !== null) {
      const copy = [...this.rows];
      copy[this.editingIndex] = payload;
      this.rows = copy;
    }

    this.isModalOpen = false;
  }

  deleteDesignation(index: number): void {
    const copy = [...this.rows];
    copy.splice(index, 1);
    this.rows = copy;
  }
}

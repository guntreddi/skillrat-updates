import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface BandInfo {
  band: string;
  experienceRange: string; // e.g. "0 - 2 years"
  maxSalary: number; // per year
}

@Component({
  selector: 'app-bands-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bands-view.component.html',
})
export class BandsViewComponent {
  searchTerm = '';

  bands: BandInfo[] = [
    { band: 'Band 3', experienceRange: '0 - 2 years', maxSalary: 800000 },
    { band: 'Band 4', experienceRange: '2 - 5 years', maxSalary: 1500000 },
    { band: 'Band 5', experienceRange: '5 - 8 years', maxSalary: 2200000 },
    { band: 'Band 6', experienceRange: '8+ years', maxSalary: 3200000 },
  ];

  get filteredBands(): BandInfo[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      return this.bands;
    }
    return this.bands.filter((b) => {
      const haystack = `${b.band} ${b.experienceRange} ${b.maxSalary}`.toLowerCase();
      return haystack.includes(term);
    });
  }
}

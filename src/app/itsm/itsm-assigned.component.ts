import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ItsmIncident, ItsmService } from './itsm.service';

@Component({
  selector: 'app-itsm-assigned',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './itsm-assigned.component.html',
})
export class ItsmAssignedComponent implements OnInit {
  assignedIncidents: ItsmIncident[] = [];

  assignedSearchTerm = '';
  assignedPriorityFilter = 'All';
  assignedCategoryFilter = 'All';
  assignedPage = 1;
  readonly assignedPageSize = 8;

  constructor(private itsmService: ItsmService, private router: Router) {}

  ngOnInit(): void {
    this.itsmService.getAssignedIncidents().subscribe((incidents) => {
      this.assignedIncidents = incidents;
    });
  }

  get filteredAssignedIncidents() {
    const term = this.assignedSearchTerm.toLowerCase().trim();
    const priority = this.assignedPriorityFilter;
    const category = this.assignedCategoryFilter;

    return this.assignedIncidents.filter((inc) => {
      const matchesPriority = priority === 'All' || inc.priority === priority;
      const matchesCategory = category === 'All' || inc.category === category;
      const haystack = `${inc.id} ${inc.title}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);
      return matchesPriority && matchesCategory && matchesSearch;
    });
  }

  get assignedTotalPages(): number {
    return Math.max(1, Math.ceil(this.filteredAssignedIncidents.length / this.assignedPageSize));
  }

  get pagedAssignedIncidents() {
    const totalPages = this.assignedTotalPages;
    if (this.assignedPage > totalPages) {
      this.assignedPage = totalPages;
    }
    const start = (this.assignedPage - 1) * this.assignedPageSize;
    return this.filteredAssignedIncidents.slice(start, start + this.assignedPageSize);
  }

  openIncidentDetails(incident: ItsmIncident): void {
    if (!incident || !incident.id) {
      return;
    }
    this.router.navigate(['/itsm/open'], {
      queryParams: { id: incident.id, source: 'assigned' },
    });
  }

  get assignedPages(): number[] {
    return Array.from({ length: this.assignedTotalPages }, (_, i) => i + 1);
  }

  goToAssignedPage(page: number): void {
    if (page < 1 || page > this.assignedTotalPages) return;
    this.assignedPage = page;
  }

  prevAssignedPage(): void {
    this.goToAssignedPage(this.assignedPage - 1);
  }

  nextAssignedPage(): void {
    this.goToAssignedPage(this.assignedPage + 1);
  }
}

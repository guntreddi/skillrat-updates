import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItsmIncident, ItsmService } from './itsm.service';

@Component({
  selector: 'app-itsm-open',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './itsm-open.component.html',
})
export class ItsmOpenComponent implements OnInit {
  openIncidents: ItsmIncident[] = [];

  selectedIncident: ItsmIncident | null = null;

  openSearchTerm = '';
  openPriorityFilter = 'All';
  openStatusFilter = 'All';
  openAssigneeFilter = 'All';
  openPage = 1;
  readonly openPageSize = 8;

  isEditingDescription = false;
  editDescriptionText = '';

  isEditingAssignee = false;
  isEditingReporter = false;

  readonly peopleOptions: string[] = [
    'Service Desk',
    'SRE Team',
    'L1 Support',
    'Vamsi Chadararam',
    'Harish',
  ];

  constructor(
    private itsmService: ItsmService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.itsmService.getOpenIncidents().subscribe((incidents) => {
      this.openIncidents = incidents;

      this.route.queryParamMap.subscribe((params) => {
        const id = (params.get('id') || '').trim();
        if (!id) {
          return;
        }
        const match = this.openIncidents.find((inc) => inc.id === id);
        if (match) {
          this.viewIncident(match);
        }
      });
    });
  }

  get filteredOpenIncidents(): ItsmIncident[] {
    const term = this.openSearchTerm.toLowerCase().trim();
    const priority = this.openPriorityFilter;
    const status = this.openStatusFilter;
    const assignee = this.openAssigneeFilter;

    return this.openIncidents.filter((inc) => {
      const matchesPriority = priority === 'All' || inc.priority === priority;
      const matchesStatus =
        status === 'All' || (inc.status || 'Open').toLowerCase() === status.toLowerCase();
      const matchesAssignee =
        assignee === 'All' || (inc.assignee || '').toLowerCase() === assignee.toLowerCase();
      const haystack = `${inc.id} ${inc.title} ${inc.description || ''}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);
      return matchesPriority && matchesStatus && matchesAssignee && matchesSearch;
    });
  }

  get openTotalPages(): number {
    return Math.max(1, Math.ceil(this.filteredOpenIncidents.length / this.openPageSize));
  }

  get pagedOpenIncidents(): ItsmIncident[] {
    const totalPages = this.openTotalPages;
    if (this.openPage > totalPages) {
      this.openPage = totalPages;
    }
    const start = (this.openPage - 1) * this.openPageSize;
    return this.filteredOpenIncidents.slice(start, start + this.openPageSize);
  }

  viewIncident(incident: ItsmIncident): void {
    this.selectedIncident = incident;

    const subs = this.getSubcategories(incident.category);
    if (!incident.subcategory && subs.length) {
      incident.subcategory = subs[0];
    }

    this.isEditingDescription = false;
    this.isEditingAssignee = false;
    this.isEditingReporter = false;
  }

  closeIncidentDetail(): void {
    this.selectedIncident = null;

    const source = this.route.snapshot.queryParamMap.get('source');
    if (source === 'assigned') {
      this.router.navigate(['/itsm/assigned']);
      return;
    }

    // Clear any id query param when closing the details view if opened directly from Open
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { id: null },
      queryParamsHandling: 'merge',
    });
  }

  get openPages(): number[] {
    return Array.from({ length: this.openTotalPages }, (_, i) => i + 1);
  }

  getSubcategories(category: string | undefined): string[] {
    switch (category) {
      case 'Cloud':
        return ['Payments', 'Network', 'Compute', 'Storage'];
      case 'Software':
        return ['Login', 'Email alerts', 'UI', 'Reporting'];
      default:
        return [];
    }
  }

  onCategoryChange(incident: ItsmIncident, category: string): void {
    incident.category = category as any;
    const subs = this.getSubcategories(category);
    if (subs.length) {
      incident.subcategory = subs[0];
    } else {
      incident.subcategory = undefined;
    }
  }

  startEditDescription(incident: ItsmIncident): void {
    this.editDescriptionText = incident.description || '';
    this.isEditingDescription = true;
  }

  saveDescription(incident: ItsmIncident): void {
    incident.description = (this.editDescriptionText || '').trim();
    this.isEditingDescription = false;
  }

  cancelDescriptionEdit(): void {
    this.isEditingDescription = false;
  }

  startEditAssignee(): void {
    this.isEditingAssignee = true;
  }

  finishEditAssignee(): void {
    this.isEditingAssignee = false;
  }

  startEditReporter(): void {
    this.isEditingReporter = true;
  }

  finishEditReporter(): void {
    this.isEditingReporter = false;
  }

  goToIncidentManagement(): void {
    // Navigate to the ITSM dashboard; current project in the header is preserved
    this.router.navigate(['/itsm']);
  }

  goToOpenPage(page: number): void {
    if (page < 1 || page > this.openTotalPages) return;
    this.openPage = page;
  }

  prevOpenPage(): void {
    this.goToOpenPage(this.openPage - 1);
  }

  nextOpenPage(): void {
    this.goToOpenPage(this.openPage + 1);
  }
}

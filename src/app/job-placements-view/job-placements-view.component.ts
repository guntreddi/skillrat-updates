import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface JobPlacement {
  code: string;
  type: 'Full-time' | 'Contract' | 'Internship';
  project: string;
  wbsCode: string;
  skill: string;
  targetDate: string;
  budgetMin: number;
  budgetMax: number;
  experienceMin: number;
  experienceMax: number;
  primarySkill: string;
  secondarySkill: string;
  descriptionBullets: string[];
}

@Component({
  selector: 'app-job-placements-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './job-placements-view.component.html',
})
export class JobPlacementsViewComponent {
  searchTerm = '';
  typeFilter = 'All';

  pageSize = 8;
  currentPage = 1;

  selectedPlacement: JobPlacement | null = null;
  editablePlacement: JobPlacement | null = null;
  descriptionText = '';
  isDirty = false;
  isEditing = false;

  placements: JobPlacement[] = [
    {
      code: 'JP-0001',
      type: 'Full-time',
      project: 'Customer Portal Rollout',
      wbsCode: 'PRJ-001-FE',
      skill: 'Angular',
      targetDate: '2025-03-31',
      budgetMin: 80000,
      budgetMax: 120000,
      experienceMin: 3,
      experienceMax: 5,
      primarySkill: 'Angular',
      secondarySkill: 'TypeScript',
      descriptionBullets: [
        'Build and maintain customer-facing Angular components',
        'Collaborate with UX to refine portal experience',
        'Work closely with backend team on API integrations',
      ],
    },
    {
      code: 'JP-0002',
      type: 'Contract',
      project: 'Core Platform Upgrades',
      wbsCode: 'PRJ-002-BE',
      skill: 'Java Spring',
      targetDate: '2025-02-28',
      budgetMin: 70000,
      budgetMax: 110000,
      experienceMin: 4,
      experienceMax: 7,
      primarySkill: 'Java Spring Boot',
      secondarySkill: 'Microservices',
      descriptionBullets: [
        'Modernize legacy services to Spring Boot',
        'Improve platform performance and reliability',
        'Participate in on-call rotation for critical upgrades',
      ],
    },
    {
      code: 'JP-0003',
      type: 'Full-time',
      project: 'Incident Analytics Dashboard',
      wbsCode: 'PRJ-003-DS',
      skill: 'Power BI',
      targetDate: '2025-04-15',
      budgetMin: 60000,
      budgetMax: 100000,
      experienceMin: 2,
      experienceMax: 4,
      primarySkill: 'Power BI',
      secondarySkill: 'SQL',
      descriptionBullets: [
        'Design interactive dashboards for ITSM incidents',
        'Model data from multiple ITSM data sources',
        'Optimize reports for executive consumption',
      ],
    },
    {
      code: 'JP-0004',
      type: 'Internship',
      project: 'Service Portal Redesign',
      wbsCode: 'PRJ-1001-FE',
      skill: 'React',
      targetDate: '2025-05-31',
      budgetMin: 20000,
      budgetMax: 30000,
      experienceMin: 0,
      experienceMax: 1,
      primarySkill: 'React',
      secondarySkill: 'CSS',
      descriptionBullets: [
        'Assist with building React components',
        'Support UI polish and responsive layouts',
        'Learn and follow engineering best practices',
      ],
    },
    {
      code: 'JP-0005',
      type: 'Contract',
      project: 'Service Portal Redesign',
      wbsCode: 'PRJ-1001-BE',
      skill: 'Node.js',
      targetDate: '2025-05-15',
      budgetMin: 75000,
      budgetMax: 115000,
      experienceMin: 4,
      experienceMax: 6,
      primarySkill: 'Node.js',
      secondarySkill: 'REST APIs',
      descriptionBullets: [
        'Implement backend services for the service portal',
        'Ensure performance and scalability of APIs',
        'Collaborate with frontend engineers on contracts',
      ],
    },
    {
      code: 'JP-0006',
      type: 'Full-time',
      project: 'Customer Portal Rollout',
      wbsCode: 'PRJ-001-QA',
      skill: 'QA Automation',
      targetDate: '2025-03-15',
      budgetMin: 55000,
      budgetMax: 90000,
      experienceMin: 3,
      experienceMax: 5,
      primarySkill: 'Selenium',
      secondarySkill: 'API Testing',
      descriptionBullets: [
        'Create and maintain regression test suites',
        'Automate critical user journeys in the portal',
        'Support continuous delivery pipeline quality',
      ],
    },
    {
      code: 'JP-0007',
      type: 'Full-time',
      project: 'Core Platform Upgrades',
      wbsCode: 'PRJ-002-DB',
      skill: 'PostgreSQL',
      targetDate: '2025-02-15',
      budgetMin: 65000,
      budgetMax: 105000,
      experienceMin: 4,
      experienceMax: 7,
      primarySkill: 'Database Optimization',
      secondarySkill: 'PostgreSQL',
      descriptionBullets: [
        'Tune database performance for core services',
        'Design and implement schema changes',
        'Work with SRE on database reliability',
      ],
    },
    {
      code: 'JP-0008',
      type: 'Contract',
      project: 'Incident Analytics Dashboard',
      wbsCode: 'PRJ-003-BE',
      skill: 'Python',
      targetDate: '2025-04-01',
      budgetMin: 70000,
      budgetMax: 115000,
      experienceMin: 3,
      experienceMax: 6,
      primarySkill: 'Python',
      secondarySkill: 'Data Pipelines',
      descriptionBullets: [
        'Build ETL pipelines for incident analytics',
        'Integrate multiple data sources into the warehouse',
        'Collaborate with BI engineers on data models',
      ],
    },
    {
      code: 'JP-0009',
      type: 'Internship',
      project: 'Internal Tools',
      wbsCode: 'PRJ-004-INT',
      skill: 'Frontend',
      targetDate: '2025-06-30',
      budgetMin: 18000,
      budgetMax: 28000,
      experienceMin: 0,
      experienceMax: 1,
      primarySkill: 'HTML/CSS/JS',
      secondarySkill: 'Design Systems',
      descriptionBullets: [
        'Support development of internal admin tools',
        'Implement simple UI features with guidance',
        'Contribute to component library where possible',
      ],
    },
    {
      code: 'JP-0010',
      type: 'Full-time',
      project: 'Internal Tools',
      wbsCode: 'PRJ-004-BE',
      skill: 'DevOps',
      targetDate: '2025-06-15',
      budgetMin: 85000,
      budgetMax: 130000,
      experienceMin: 5,
      experienceMax: 8,
      primarySkill: 'DevOps',
      secondarySkill: 'Kubernetes',
      descriptionBullets: [
        'Own CI/CD pipelines for internal tools',
        'Improve observability and monitoring',
        'Help define infrastructure best practices',
      ],
    },
  ];

  get types(): string[] {
    return ['All', 'Full-time', 'Contract', 'Internship'];
  }

  get filteredPlacements(): JobPlacement[] {
    const term = this.searchTerm.toLowerCase().trim();
    const type = this.typeFilter;

    return this.placements.filter((p) => {
      const matchesType = type === 'All' || p.type === type;
      const haystack = `${p.code} ${p.project} ${p.wbsCode} ${p.skill}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);
      return matchesType && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredPlacements.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedPlacements(): JobPlacement[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredPlacements.slice(start, start + this.pageSize);
  }

  openDetails(placement: JobPlacement): void {
    this.selectedPlacement = placement;
    this.editablePlacement = {
      ...placement,
      descriptionBullets: [...placement.descriptionBullets],
    };
    this.descriptionText = placement.descriptionBullets.join('\n');
    this.isDirty = false;
    this.isEditing = false;
  }

  backToList(): void {
    this.selectedPlacement = null;
    this.editablePlacement = null;
    this.descriptionText = '';
    this.isDirty = false;
    this.isEditing = false;
  }

  createPlacement(): void {
    // Placeholder for future create form logic
    this.selectedPlacement = null;
    this.editablePlacement = null;
    this.descriptionText = '';
    this.isDirty = false;
    this.isEditing = false;
  }

  markDirty(): void {
    if (this.isEditing) {
      this.isDirty = true;
    }
  }

  startEditing(): void {
    if (!this.selectedPlacement || !this.editablePlacement) {
      return;
    }
    this.isEditing = true;
    this.isDirty = false;
  }

  cancelEdit(): void {
    if (!this.selectedPlacement) {
      return;
    }

    // Restore from the currently saved placement and exit edit mode
    this.editablePlacement = {
      ...this.selectedPlacement,
      descriptionBullets: [...this.selectedPlacement.descriptionBullets],
    };
    this.descriptionText = this.selectedPlacement.descriptionBullets.join('\n');
    this.isDirty = false;
    this.isEditing = false;
  }

  revertChanges(): void {
    if (!this.selectedPlacement) {
      return;
    }

    // Restore from the currently saved placement but stay in edit mode
    this.editablePlacement = {
      ...this.selectedPlacement,
      descriptionBullets: [...this.selectedPlacement.descriptionBullets],
    };
    this.descriptionText = this.selectedPlacement.descriptionBullets.join('\n');
    this.isDirty = false;
  }

  savePlacement(): void {
    if (!this.selectedPlacement || !this.editablePlacement) {
      return;
    }

    const index = this.placements.findIndex(
      (p) => p.code === this.selectedPlacement!.code
    );
    if (index === -1) {
      return;
    }

    const descriptionBullets = this.descriptionText
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const updated: JobPlacement = {
      ...this.editablePlacement,
      descriptionBullets,
    };

    this.placements[index] = updated;
    this.selectedPlacement = updated;
    this.editablePlacement = {
      ...updated,
      descriptionBullets: [...updated.descriptionBullets],
    };
    this.isDirty = false;
    this.isEditing = false;
  }

  deletePlacement(): void {
    if (!this.selectedPlacement) {
      return;
    }

    const index = this.placements.findIndex(
      (p) => p.code === this.selectedPlacement!.code
    );
    if (index === -1) {
      return;
    }

    this.placements.splice(index, 1);
    this.backToList();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }
}

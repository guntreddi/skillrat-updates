import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface LeaveType {
  name: string;
  daysPerYear: number;
}

interface LeavePolicy {
  code: string;
  country: string;
  city: string;
  creditType: string;
  band: string;

  // Detailed leave types for this policy
  leaveTypes: LeaveType[];

  // Accrual settings
  accrualMonthly: boolean;
  accrualQuarterly: boolean;
  accrualYearlyCredit: boolean;
  accrualOnJoiningProportionate: boolean;
  accrualNoneDirectAllocation: boolean;

  // Carry forward
  carryForwardAllowed: boolean;

  // Encashment
  encashmentAllowed: boolean;

  // Negative balance rules
  allowNegativeBalance: boolean;
  maxNegativeLimit: number; // e.g. -3 means up to 3 days negative
  autoConvertNegativeToLOP: boolean;

  // Clubbing rules
  blockClubCLAndSL: boolean;

  // Probation applicability
  applicableDuringProbation: boolean;
}

@Component({
  selector: 'app-leave-policies-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './leave-policies-view.component.html',
})
export class LeavePoliciesViewComponent {
  searchTerm = '';
  countryFilter = 'All';
  creditTypeFilter = 'All';
  bandFilter = 'All';

  pageSize = 8;
  currentPage = 1;

  // Master list
  policies: LeavePolicy[] = [
    {
      code: 'LP-IN-BLR-01',
      country: 'India',
      city: 'Bangalore',
      creditType: 'Monthly incremental',
      band: 'Band 5',
      leaveTypes: [
        { name: 'Casual Leave', daysPerYear: 7 },
        { name: 'Sick Leave', daysPerYear: 6 },
        { name: 'Earned Leave', daysPerYear: 12 },
      ],
      accrualMonthly: true,
      accrualQuarterly: false,
      accrualYearlyCredit: false,
      accrualOnJoiningProportionate: true,
      accrualNoneDirectAllocation: false,
      carryForwardAllowed: true,
      encashmentAllowed: true,
      allowNegativeBalance: false,
      maxNegativeLimit: -3,
      autoConvertNegativeToLOP: true,
      blockClubCLAndSL: true,
      applicableDuringProbation: false,
    },
    {
      code: 'LP-IN-HYD-01',
      country: 'India',
      city: 'Hyderabad',
      creditType: 'Advance',
      band: 'Band 4',
      leaveTypes: [
        { name: 'Casual Leave', daysPerYear: 6 },
        { name: 'Sick Leave', daysPerYear: 6 },
        { name: 'Earned Leave', daysPerYear: 10 },
      ],
      accrualMonthly: false,
      accrualQuarterly: true,
      accrualYearlyCredit: false,
      accrualOnJoiningProportionate: false,
      accrualNoneDirectAllocation: false,
      carryForwardAllowed: true,
      encashmentAllowed: false,
      allowNegativeBalance: true,
      maxNegativeLimit: -2,
      autoConvertNegativeToLOP: false,
      blockClubCLAndSL: false,
      applicableDuringProbation: true,
    },
    {
      code: 'LP-IN-GLOBAL-01',
      country: 'India',
      city: 'Global',
      creditType: 'Monthly incremental',
      band: 'All Bands',
      leaveTypes: [
        { name: 'Casual Leave', daysPerYear: 7 },
        { name: 'Sick Leave', daysPerYear: 7 },
        { name: 'Earned Leave', daysPerYear: 15 },
      ],
      accrualMonthly: true,
      accrualQuarterly: false,
      accrualYearlyCredit: false,
      accrualOnJoiningProportionate: true,
      accrualNoneDirectAllocation: false,
      carryForwardAllowed: true,
      encashmentAllowed: true,
      allowNegativeBalance: false,
      maxNegativeLimit: -3,
      autoConvertNegativeToLOP: true,
      blockClubCLAndSL: true,
      applicableDuringProbation: false,
    },
    {
      code: 'LP-US-NYC-01',
      country: 'USA',
      city: 'New York',
      creditType: 'Advance',
      band: 'Band 6',
      leaveTypes: [
        { name: 'Casual Leave', daysPerYear: 5 },
        { name: 'Sick Leave', daysPerYear: 5 },
        { name: 'Earned Leave', daysPerYear: 15 },
      ],
      accrualMonthly: false,
      accrualQuarterly: false,
      accrualYearlyCredit: true,
      accrualOnJoiningProportionate: false,
      accrualNoneDirectAllocation: false,
      carryForwardAllowed: true,
      encashmentAllowed: true,
      allowNegativeBalance: true,
      maxNegativeLimit: -3,
      autoConvertNegativeToLOP: false,
      blockClubCLAndSL: true,
      applicableDuringProbation: true,
    },
  ];

  // Detail state
  selectedPolicy: LeavePolicy | null = null;
  editablePolicy: LeavePolicy | null = null;

  newLeaveTypeName = '';
  newLeaveTypeDays: number | null = null;

  get countries(): string[] {
    const unique = new Set(this.policies.map((p) => p.country));
    return ['All', ...Array.from(unique.values()).sort()];
  }

  get creditTypes(): string[] {
    const unique = new Set(this.policies.map((p) => p.creditType));
    return ['All', ...Array.from(unique.values()).sort()];
  }

  get bands(): string[] {
    const unique = new Set(this.policies.map((p) => p.band));
    return ['All', ...Array.from(unique.values()).sort()];
  }

  get filteredPolicies(): LeavePolicy[] {
    const term = this.searchTerm.toLowerCase().trim();
    const country = this.countryFilter;
    const creditType = this.creditTypeFilter;
    const band = this.bandFilter;

    return this.policies.filter((p) => {
      const matchesCountry = country === 'All' || p.country === country;
      const matchesCreditType =
        creditType === 'All' || p.creditType === creditType;
      const matchesBand = band === 'All' || p.band === band;

      const haystack = `${p.code} ${p.city} ${p.country} ${p.creditType} ${p.band}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);

      return matchesCountry && matchesCreditType && matchesBand && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredPolicies.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedPolicies(): LeavePolicy[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredPolicies.slice(start, start + this.pageSize);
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

  selectPolicy(policy: LeavePolicy): void {
    this.selectedPolicy = policy;
    this.editablePolicy = {
      ...policy,
      leaveTypes: policy.leaveTypes.map((lt) => ({ ...lt })),
    };
  }

  backToList(): void {
    this.selectedPolicy = null;
    this.editablePolicy = null;
    this.newLeaveTypeName = '';
    this.newLeaveTypeDays = null;
  }

  addLeaveType(): void {
    if (!this.editablePolicy) {
      return;
    }
    const name = this.newLeaveTypeName.trim();
    const days = this.newLeaveTypeDays ?? 0;
    if (!name) {
      return;
    }
    this.editablePolicy.leaveTypes = [
      ...this.editablePolicy.leaveTypes,
      { name, daysPerYear: days },
    ];
    this.newLeaveTypeName = '';
    this.newLeaveTypeDays = null;
  }

  removeLeaveType(index: number): void {
    if (!this.editablePolicy) {
      return;
    }
    this.editablePolicy.leaveTypes = this.editablePolicy.leaveTypes.filter(
      (_, i) => i !== index
    );
  }

  savePolicy(): void {
    if (!this.selectedPolicy || !this.editablePolicy) {
      return;
    }

    this.policies = this.policies.map((p) =>
      p.code === this.selectedPolicy!.code ? { ...this.editablePolicy! } : p
    );

    const updated = this.policies.find(
      (p) => p.code === this.editablePolicy!.code
    );
    this.selectedPolicy = updated ? { ...updated } : null;
    this.editablePolicy = this.selectedPolicy
      ? {
          ...this.selectedPolicy,
          leaveTypes: this.selectedPolicy.leaveTypes.map((lt) => ({ ...lt })),
        }
      : null;
  }

  cancelEdit(): void {
    if (!this.selectedPolicy) {
      this.backToList();
      return;
    }
    this.editablePolicy = {
      ...this.selectedPolicy,
      leaveTypes: this.selectedPolicy.leaveTypes.map((lt) => ({ ...lt })),
    };
    this.newLeaveTypeName = '';
    this.newLeaveTypeDays = null;
  }
}

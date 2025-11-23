import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, CreateBusinessPayload } from '../core/services/user.service';

@Component({
  selector: 'app-company-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-8 max-w-4xl mx-auto">
      <h1 class="text-2xl font-semibold text-neutral-900 mb-4">Company</h1>

      <ng-container *ngIf="isLoading; else loaded">
        <p class="text-sm text-neutral-500">Loading company details...</p>
      </ng-container>

      <ng-template #loaded>
        <ng-container *ngIf="hasBusiness && business; else noBusiness">
          <div
            *ngIf="business?.status === 'PENDING_APPROVAL'"
            class="mb-4 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 flex items-start gap-2"
          >
            <span class="mt-0.5 inline-flex h-2 w-2 rounded-full bg-amber-500"></span>
            <div>
              <p class="font-medium">Your business is under review</p>
              <p class="text-[13px] text-amber-800 mt-0.5">
                We've received your onboarding details for
                <span class="font-semibold">{{ business?.name }}</span>.
                Our team is verifying the information and will activate your workspace shortly.
              </p>
            </div>
          </div>

          <div class="mb-6 border border-neutral-200 rounded-lg p-4 bg-white">
            <h2 class="text-lg font-semibold text-neutral-900 mb-2">
              {{ business?.name }}
            </h2>
            <p class="text-sm text-neutral-600 mb-1">
              Type: <span class="font-medium">{{ business?.type }}</span>
            </p>
            <p class="text-sm text-neutral-600 mb-1">
              Contact: <span class="font-medium">{{ business?.contactEmail }}</span>
              · <span class="font-medium">{{ business?.contactPhone }}</span>
            </p>
            <p class="text-sm text-neutral-600 mb-1" *ngIf="business?.website">
              Website: <span class="font-medium">{{ business?.website }}</span>
            </p>
            <p class="text-sm text-neutral-600" *ngIf="business?.address as addr">
              Address:
              <span class="font-medium">
                {{ addr.line1 }}
                <ng-container *ngIf="addr.line2">, {{ addr.line2 }}</ng-container>,
                {{ addr.city }}, {{ addr.state }}, {{ addr.country }} - {{ addr.postalCode }}
              </span>
            </p>
          </div>
        </ng-container>

        <ng-template #noBusiness>
          <p class="text-sm text-neutral-600 mb-4">
            No business is currently onboarded. Use the form below to add your business.
          </p>

          <button
            type="button"
            class="mb-4 inline-flex items-center px-4 py-2 rounded-md bg-primary text-white text-sm font-medium hover:bg-primary/90"
            (click)="showForm = !showForm"
          >
            {{ showForm ? 'Hide business form' : 'Add business' }}
          </button>

          <form
            *ngIf="showForm"
            (ngSubmit)="onSubmit()"
            class="space-y-6 border border-neutral-200 rounded-lg p-6 bg-white"
          >
            <!-- Basic details -->
            <section>
              <h2 class="text-lg font-semibold text-neutral-900 mb-3">Basic details</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-neutral-700 mb-1">Name</label>
                  <input
                    type="text"
                    class="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm"
                    [(ngModel)]="form.name"
                    name="name"
                    required
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-neutral-700 mb-1">Type</label>
                  <select
                    class="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm"
                    [(ngModel)]="form.type"
                    name="type"
                    required
                  >
                    <option value="COMPANY">Company</option>
                    <option value="COLLEGE">College</option>
                    <option value="UNIVERSITY">University</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-neutral-700 mb-1">Contact email</label>
                  <input
                    type="email"
                    class="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm"
                    [(ngModel)]="form.contactEmail"
                    name="contactEmail"
                    required
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-neutral-700 mb-1">Contact phone</label>
                  <input
                    type="text"
                    class="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm"
                    [(ngModel)]="form.contactPhone"
                    name="contactPhone"
                    required
                  />
                </div>
                <div class="md:col-span-2">
                  <label class="block text-sm font-medium text-neutral-700 mb-1">Website</label>
                  <input
                    type="text"
                    class="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm"
                    [(ngModel)]="form.website"
                    name="website"
                  />
                </div>
              </div>
            </section>

            <!-- Address -->
            <section>
              <h2 class="text-lg font-semibold text-neutral-900 mb-3">Address</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="md:col-span-2">
                  <label class="block text-sm font-medium text-neutral-700 mb-1">Address line 1</label>
                  <input
                    type="text"
                    class="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm"
                    [(ngModel)]="form.address.line1"
                    name="addressLine1"
                    required
                  />
                </div>
                <div class="md:col-span-2">
                  <label class="block text-sm font-medium text-neutral-700 mb-1">Address line 2</label>
                  <input
                    type="text"
                    class="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm"
                    [(ngModel)]="form.address.line2"
                    name="addressLine2"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-neutral-700 mb-1">City</label>
                  <input
                    type="text"
                    class="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm"
                    [(ngModel)]="form.address.city"
                    name="city"
                    required
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-neutral-700 mb-1">State</label>
                  <input
                    type="text"
                    class="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm"
                    [(ngModel)]="form.address.state"
                    name="state"
                    required
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-neutral-700 mb-1">Country</label>
                  <input
                    type="text"
                    class="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm"
                    [(ngModel)]="form.address.country"
                    name="country"
                    required
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-neutral-700 mb-1">Postal code</label>
                  <input
                    type="text"
                    class="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm"
                    [(ngModel)]="form.address.postalCode"
                    name="postalCode"
                    required
                  />
                </div>
              </div>
            </section>

            <div class="flex items-center gap-3">
              <button
                type="submit"
                class="inline-flex items-center px-4 py-2 rounded-md bg-primary text-white text-sm font-medium hover:bg-primary/90"
                [disabled]="isSubmitting"
              >
                {{ isSubmitting ? 'Saving...' : 'Save business' }}
              </button>
            </div>
          </form>
        </ng-template>
      </ng-template>
    </div>
  `,
})
export class CompanyViewComponent implements OnInit {
  isLoading = true;
  hasBusiness = false;
  showForm = true;
  isSubmitting = false;
  business: any | null = null;

  form: CreateBusinessPayload = {
    name: '',
    type: 'COMPANY',
    contactEmail: '',
    contactPhone: '',
    website: '',
    address: {
      line1: '',
      line2: '',
      city: '',
      state: '',
      country: '',
      postalCode: '',
    },
  };

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadBusiness();
  }

  onSubmit(): void {
    if (this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.userService.createBusiness(this.form).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.showForm = false;
        this.loadBusiness();
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error('Failed to create business', err);
      },
    });
  }

  private loadBusiness(): void {
    this.isLoading = true;
    this.userService.getMyBusiness().subscribe({
      next: (me) => {
        const anyMe = me as any;
        this.business = anyMe.business ?? null;
        this.hasBusiness = !!this.business;
        this.isLoading = false;
      },
      error: () => {
        this.business = null;
        this.hasBusiness = false;
        this.isLoading = false;
      },
    });
  }
}

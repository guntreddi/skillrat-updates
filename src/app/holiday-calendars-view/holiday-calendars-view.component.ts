import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface HolidayCalendarSummary {
  code: string;
  city: string;
  projectName?: string;
  numberOfHolidays: number;
}

interface HolidaySummary {
  code: string;
  name: string;
  date: string; // ISO or display string
  calendarCode: string;
}

@Component({
  selector: 'app-holiday-calendars-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './holiday-calendars-view.component.html',
})
export class HolidayCalendarsViewComponent {
  searchTerm = '';
  cityFilter = 'All';
  projectFilter = 'All';

  pageSize = 8;
  currentPage = 1;

  // Inner holidays table (inside selected calendar details)
  holidaySearchTerm = '';
  holidayYearFilter = 'All';
  holidayPageSize = 8;
  holidayCurrentPage = 1;

  // Edit holiday popup
  editingHoliday: HolidaySummary | null = null;
  editHolidayCode = '';
  editHolidayName = '';
  editHolidayDate = '';

  // Add holiday popup
  isAddingHoliday = false;
  newHolidayCode = '';
  newHolidayName = '';
  newHolidayDate = '';

  // Create calendar form
  isCreating = false;
  newCalendarCountry = '';
  newCalendarCity = '';
  newCalendarProject = '';

  readonly countries = ['India', 'United States', 'United Kingdom'];
  readonly availableCities = ['Bangalore', 'Hyderabad', 'Pune'];
  readonly availableProjects = [
    'Project Phoenix',
    'Project Orion',
    'Internal Initiatives',
  ];

  selectedCalendar: HolidayCalendarSummary | null = null;

  calendars: HolidayCalendarSummary[] = [
    {
      code: 'CAL-001',
      city: 'Bangalore',
      projectName: 'Project Phoenix',
      numberOfHolidays: 3,
    },
    {
      code: 'CAL-002',
      city: 'Bangalore',
      numberOfHolidays: 2,
    },
    {
      code: 'CAL-003',
      city: 'Hyderabad',
      projectName: 'Project Orion',
      numberOfHolidays: 2,
    },
    {
      code: 'CAL-004',
      city: 'Pune',
      projectName: 'Internal Initiatives',
      numberOfHolidays: 2,
    },
  ];

  holidays: HolidaySummary[] = [
    {
      code: 'HOL-001',
      name: 'New Year\'s Day',
      date: '2025-01-01',
      calendarCode: 'CAL-001',
    },
    {
      code: 'HOL-002',
      name: 'Republic Day',
      date: '2025-01-26',
      calendarCode: 'CAL-002',
    },
    {
      code: 'HOL-003',
      name: 'Good Friday',
      date: '2025-04-18',
      calendarCode: 'CAL-003',
    },
    {
      code: 'HOL-004',
      name: 'Labour Day',
      date: '2025-05-01',
      calendarCode: 'CAL-004',
    },
    {
      code: 'HOL-005',
      name: 'Independence Day',
      date: '2025-08-15',
      calendarCode: 'CAL-003',
    },
    {
      code: 'HOL-006',
      name: 'Diwali',
      date: '2025-10-20',
      calendarCode: 'CAL-001',
    },
    {
      code: 'HOL-007',
      name: 'Christmas',
      date: '2025-12-25',
      calendarCode: 'CAL-004',
    },
  ];

  get cities(): string[] {
    const unique = new Set(this.calendars.map((c) => c.city));
    return Array.from(unique.values()).sort();
  }

  get projects(): string[] {
    const unique = new Set(
      this.calendars
        .map((c) => c.projectName)
        .filter((p): p is string => !!p)
    );
    return Array.from(unique.values()).sort();
  }

  get filteredCalendars(): HolidayCalendarSummary[] {
    const term = this.searchTerm.toLowerCase().trim();
    const city = this.cityFilter;
    const project = this.projectFilter;

    return this.calendars.filter((c) => {
      const matchesCity = city === 'All' || c.city === city;
      const matchesProject =
        project === 'All' || (c.projectName && c.projectName === project);
      const haystack = `${c.code} ${c.city} ${c.projectName ?? ''}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);
      return matchesCity && matchesProject && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredCalendars.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedCalendars(): HolidayCalendarSummary[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredCalendars.slice(start, start + this.pageSize);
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

  get holidaysForSelected(): HolidaySummary[] {
    if (!this.selectedCalendar) {
      return [];
    }
    return this.holidays.filter(
      (h) => h.calendarCode === this.selectedCalendar!.code
    );
  }

  get holidayYears(): string[] {
    const years = new Set(
      this.holidaysForSelected.map((h) => h.date.substring(0, 4))
    );
    return Array.from(years.values()).sort();
  }

  get filteredHolidaysForSelected(): HolidaySummary[] {
    const term = this.holidaySearchTerm.toLowerCase().trim();
    const year = this.holidayYearFilter;

    return this.holidaysForSelected.filter((h) => {
      const matchesYear = year === 'All' || h.date.startsWith(year);
      const haystack = `${h.code} ${h.name}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);
      return matchesYear && matchesSearch;
    });
  }

  get holidayTotalPages(): number {
    const total = this.filteredHolidaysForSelected.length;
    return total === 0 ? 1 : Math.ceil(total / this.holidayPageSize);
  }

  get holidayPages(): number[] {
    return Array.from({ length: this.holidayTotalPages }, (_, i) => i + 1);
  }

  get pagedHolidaysForSelected(): HolidaySummary[] {
    const start = (this.holidayCurrentPage - 1) * this.holidayPageSize;
    return this.filteredHolidaysForSelected.slice(
      start,
      start + this.holidayPageSize
    );
  }

  goToHolidayPage(page: number): void {
    if (page < 1 || page > this.holidayTotalPages) {
      return;
    }
    this.holidayCurrentPage = page;
  }

  goToPreviousHolidayPage(): void {
    if (this.holidayCurrentPage > 1) {
      this.holidayCurrentPage--;
    }
  }

  goToNextHolidayPage(): void {
    if (this.holidayCurrentPage < this.holidayTotalPages) {
      this.holidayCurrentPage++;
    }
  }

  viewDetails(calendar: HolidayCalendarSummary): void {
    this.selectedCalendar = calendar;
    // reset inner table state when opening a calendar
    this.holidaySearchTerm = '';
    this.holidayYearFilter = 'All';
    this.holidayCurrentPage = 1;
  }

  backToList(): void {
    this.selectedCalendar = null;
  }

  onAddCalendar(): void {
    this.isCreating = true;
    this.newCalendarCountry = '';
    this.newCalendarCity = '';
    this.newCalendarProject = '';
  }

  cancelCreate(): void {
    this.isCreating = false;
  }

  saveNewCalendar(): void {
    if (!this.newCalendarCountry.trim()) {
      return;
    }

    const nextIndex = this.calendars.length + 1;
    const code = `CAL-${nextIndex.toString().padStart(3, '0')}`;

    this.calendars = [
      {
        code,
        city: this.newCalendarCity || 'Global',
        projectName: this.newCalendarProject || undefined,
        numberOfHolidays: 0,
      },
      ...this.calendars,
    ];

    this.isCreating = false;
  }

  // --- Holiday editing within a calendar ---

  startEditHoliday(holiday: HolidaySummary): void {
    this.editingHoliday = { ...holiday };
    this.editHolidayCode = holiday.code;
    this.editHolidayName = holiday.name;
    this.editHolidayDate = holiday.date;
  }

  cancelEditHoliday(): void {
    this.editingHoliday = null;
  }

  saveEditHoliday(): void {
    if (!this.editingHoliday) {
      return;
    }

    const index = this.holidays.findIndex(
      (h) =>
        h.calendarCode === this.editingHoliday!.calendarCode &&
        h.code === this.editingHoliday!.code
    );
    if (index === -1) {
      this.editingHoliday = null;
      return;
    }

    this.holidays[index] = {
      ...this.holidays[index],
      code: this.editHolidayCode.trim() || this.holidays[index].code,
      name: this.editHolidayName.trim() || this.holidays[index].name,
      date: this.editHolidayDate || this.holidays[index].date,
    };

    this.editingHoliday = null;
  }

  deleteHoliday(holiday: HolidaySummary): void {
    this.holidays = this.holidays.filter(
      (h) => !(h.calendarCode === holiday.calendarCode && h.code === holiday.code)
    );

    // keep count in sync on calendar summary
    this.calendars = this.calendars.map((cal) =>
      cal.code === holiday.calendarCode && cal.numberOfHolidays > 0
        ? { ...cal, numberOfHolidays: cal.numberOfHolidays - 1 }
        : cal
    );
  }

  // --- Add holiday to current calendar ---

  startAddHoliday(): void {
    if (!this.selectedCalendar) {
      return;
    }
    this.isAddingHoliday = true;
    this.newHolidayCode = '';
    this.newHolidayName = '';
    this.newHolidayDate = '';
  }

  cancelAddHoliday(): void {
    this.isAddingHoliday = false;
  }

  saveNewHoliday(): void {
    if (!this.selectedCalendar) {
      return;
    }

    const code =
      this.newHolidayCode.trim() ||
      `HOL-${(this.holidays.length + 1).toString().padStart(3, '0')}`;

    this.holidays = [
      {
        code,
        name: this.newHolidayName.trim() || 'New holiday',
        date: this.newHolidayDate || new Date().toISOString().slice(0, 10),
        calendarCode: this.selectedCalendar.code,
      },
      ...this.holidays,
    ];

    // update count on calendar summary
    this.calendars = this.calendars.map((cal) =>
      cal.code === this.selectedCalendar!.code
        ? { ...cal, numberOfHolidays: cal.numberOfHolidays + 1 }
        : cal
    );

    this.isAddingHoliday = false;
  }
}

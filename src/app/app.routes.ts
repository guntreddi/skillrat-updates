import { Routes } from '@angular/router';
import { DashboardViewComponent } from './dashboard/dashboard-view.component';
import { LandingViewComponent } from './landing-view/landing-view.component';
import { LoginViewComponent } from './auth/login-view.component';
import { SignupViewComponent } from './auth/signup-view.component';
import { ProjectsViewComponent } from './projects/projects-view.component';
import { WbsViewComponent } from './wbs-view/wbs-view.component';
import { EmployeesViewComponent } from './employees/employees-view.component';
import { EmployeesFormComponent } from './employees-form/employees-form.component';
import { EmployeeBasicFormComponent } from './employee-basic-form/employee-basic-form.component';
import { LeavePoliciesViewComponent } from './leave-policies-view/leave-policies-view.component';
import { AttendanceSettingsViewComponent } from './attendance-settings-view/attendance-settings-view.component';
import { BandsViewComponent } from './bands-view/bands-view.component';
import { JobPlacementsViewComponent } from './job-placements-view/job-placements-view.component';
import { DepartmentsViewComponent } from './departments-view/departments-view.component';
import { HolidayCalendarsViewComponent } from './holiday-calendars-view/holiday-calendars-view.component';
import { ItsmViewComponent } from './itsm/itsm-view.component';
import { ItsmDashboardComponent } from './itsm/itsm-dashboard.component';
import { ItsmTeamsComponent } from './itsm/itsm-teams.component';
import { ItsmGroupsComponent } from './itsm/itsm-groups.component';
import { ItsmAssignedComponent } from './itsm/itsm-assigned.component';
import { ItsmNewComponent } from './itsm/itsm-new.component';
import { ItsmOpenComponent } from './itsm/itsm-open.component';
import { ItsmDetailsComponent } from './itsm/itsm-details.component';
import { ItecViewComponent } from './itec/itec-view.component';
import { ItecDashboardComponent } from './itec/itec-dashboard.component';
import { ItecTasksComponent } from './itec/itec-tasks.component';
import { ItecTeamsComponent } from './itec/itec-teams.component';
import { ItecReleasesComponent } from './itec/itec-releases.component';
import { SkillmindViewComponent } from './skillmind-view/skillmind-view.component';
import { CompanyViewComponent } from './company-view/company-view.component';
import { ReportsViewComponent } from './reports-view/reports-view.component';
import { AiAssistantViewComponent } from './ai-assistant-view/ai-assistant-view.component';
import { ProfileViewComponent } from './profile-view/profile-view.component';
import { RolesViewComponent } from './roles-view/roles-view.component';
import { UserGroupsViewComponent } from './user-groups-view/user-groups-view.component';
import { DesignationsViewComponent } from './designations-view/designations-view.component';
import { ExpensesViewComponent } from './expenses-view/expenses-view.component';
import { AssetsViewComponent } from './assets-view/assets-view.component';
import { AssetCategoriesViewComponent } from './asset-categories-view/asset-categories-view.component';
import { AssetInventoryViewComponent } from './asset-inventory-view/asset-inventory-view.component';
import { AssetTypesViewComponent } from './asset-types-view/asset-types-view.component';
import { AssetRequestsViewComponent } from './asset-requests-view/asset-requests-view.component';
import { AssetReturnsViewComponent } from './asset-returns-view/asset-returns-view.component';
import { AssetDamageLossViewComponent } from './asset-damage-loss-view/asset-damage-loss-view.component';
import { TimeEntryViewComponent } from './time-entry-view/time-entry-view.component';
import { ProjectFormComponent } from './project-form/project-form.component';
import { ProjectTypesViewComponent } from './project-types-view/project-types-view.component';
import { UsersViewComponent } from './users-view/users-view.component';
import { UsersFormComponent } from './users-form/users-form.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: LandingViewComponent },
  { path: 'dashboard', component: DashboardViewComponent },
  { path: 'login', component: LoginViewComponent },
  { path: 'signup', component: SignupViewComponent },
  { path: 'company', component: CompanyViewComponent },
  { path: 'projects', component: ProjectsViewComponent },
  { path: 'projects/new', component: ProjectFormComponent },
  { path: 'projects/types', component: ProjectTypesViewComponent },
  { path: 'projects/:id', component: ProjectsViewComponent },
  { path: 'wbs-elements', component: WbsViewComponent },
  { path: 'employees', component: EmployeesViewComponent },
  { path: 'employees/new', component: EmployeeBasicFormComponent },
  { path: 'employees/:id/edit', component: EmployeesFormComponent },
  { path: 'leave-policies', component: LeavePoliciesViewComponent },
  { path: 'attendance-settings', component: AttendanceSettingsViewComponent },
  { path: 'bands', component: BandsViewComponent },
  { path: 'job-placements', component: JobPlacementsViewComponent },
  { path: 'users', component: UsersViewComponent },
  { path: 'users/new', component: UsersFormComponent },
  { path: 'users/:id/edit', component: UsersFormComponent },
  { path: 'departments', component: DepartmentsViewComponent },
  { path: 'holiday-calendars', component: HolidayCalendarsViewComponent },
  {
    path: 'itsm',
    component: ItsmViewComponent,
    children: [
      { path: '', pathMatch: 'full', component: ItsmDashboardComponent },
      { path: 'assigned', component: ItsmAssignedComponent },
      { path: 'new', component: ItsmNewComponent },
      { path: 'teams', component: ItsmTeamsComponent },
      { path: 'groups', component: ItsmGroupsComponent },
      { path: 'details/:id', component: ItsmDetailsComponent },
      { path: 'open', component: ItsmOpenComponent },
    ],
  },
  {
    path: 'itec',
    component: ItecViewComponent,
    children: [
      { path: '', pathMatch: 'full', component: ItecDashboardComponent },
      { path: 'tasks', component: ItecTasksComponent },
      { path: 'teams', component: ItecTeamsComponent },
      { path: 'releases', component: ItecReleasesComponent },
    ],
  },
  { path: 'skillmind', component: SkillmindViewComponent },
  { path: 'reports', component: ReportsViewComponent },
  { path: 'ai-assistant', component: AiAssistantViewComponent },
  { path: 'roles', component: RolesViewComponent },
  { path: 'user-groups', component: UserGroupsViewComponent },
  { path: 'profile', component: ProfileViewComponent },
  { path: 'designations', component: DesignationsViewComponent },
  { path: 'expenses', component: ExpensesViewComponent },
  { path: 'assets', component: AssetsViewComponent },
  { path: 'assets/categories', component: AssetCategoriesViewComponent },
  { path: 'assets/types', component: AssetTypesViewComponent },
  { path: 'assets/inventory', component: AssetInventoryViewComponent },
  { path: 'assets/requests', component: AssetRequestsViewComponent },
  { path: 'assets/returns', component: AssetReturnsViewComponent },
  { path: 'assets/damage-loss', component: AssetDamageLossViewComponent },
  { path: 'time-entry', component: TimeEntryViewComponent },
];

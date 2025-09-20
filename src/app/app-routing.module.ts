import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { MainDashboardComponent } from './admin/main-dashboard/main-dashboard.component';

import { CreateCaseComponent } from './agent/create-case/create-case.component';
import { CaseDashboardComponent } from './agent/case-dashboard/case-dashboard.component';
import { ServiceListComponent } from './agent/service-list/service-list.component';

import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { AgentLayoutComponent } from './layout/agent-layout/agent-layout.component';

import { MyCaseListWidgetComponent } from './shared/my-case-list-widget/my-case-list-widget.component';
import { CaselistingComponent } from './agent/caselisting/caselisting.component';
import { CaseComponent } from './agent/case/case.component';
import { VendorServiceLocationListComponent } from './agent/vendor-service-location-list/vendor-service-location-list.component';

import { CaseTableWidgetComponent } from './admin/case-table-widget/case-table-widget.component';
import { PoolCasesComponent } from './admin/pool-cases/pool-cases.component';
import { CompanyComponent } from './admin/company/company.component';
import { ServiceTypesComponent } from './admin/service-types/service-types.component';
import { UsersComponent } from './admin/users/users.component';
import { VendorRegisterComponent } from './shared/vendor-register/vendor-register.component';
import { VendorListComponent } from './shared/vendor-list/vendor-list.component';
import { StateComponent } from './admin/state/state.component';
import { AccountListWidgetComponent } from './admin/account-list-widget/account-list-widget.component';
import { ReportsComponent } from './admin/reports/reports.component';
import { AccountantLayoutComponent } from './layout/accountant-layout/accountant-layout.component';
import { AccountsLandingpageComponent } from './accounts/accounts-landingpage/accounts-landingpage.component';
import { AccountsAnalyticsTableComponent } from './accounts/accounts-analytics-table/accounts-analytics-table.component';
import { AccountsAnalyticsComponent } from './accounts/accounts-analytics/accounts-analytics.component';
import { TeamleaderLandingComponent } from './teamleader/teamleader-landing/teamleader-landing.component';
import { TeamleaderLayoutComponent } from './layout/teamleader-layout/teamleader-layout.component';



const routes: Routes = [
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },

  {
    path: 'auth',
    loadChildren: () =>
      import('./authentication/authentication.module').then(m => m.AuthenticationModule),
  },
{
  path: 'admin',
  component: AdminLayoutComponent,
  children: [
    { path: 'dashboard', component: AdminDashboardComponent },
    { path: 'main', component: MainDashboardComponent },
     { path: 'casetable', component: CaseTableWidgetComponent },
     { path: 'pool-cases', component: PoolCasesComponent },
     { path: 'company', component: CompanyComponent },
      { path: 'service-types', component: ServiceTypesComponent },
    { path:'users', component:UsersComponent},
    { path: 'vendor-register', component: VendorRegisterComponent },
    { path: 'vendor-list', component: VendorListComponent },
    { path: 'state', component: StateComponent},
    { path: 'accounts', component: AccountListWidgetComponent},
    { path: 'report', component:ReportsComponent}
  ]
},
  {
    path: 'agent',
    component: AgentLayoutComponent,
    children: [
      { path: 'case-list', component: MyCaseListWidgetComponent }, 

      { path: 'createcase', component: CreateCaseComponent },
      { path: 'case-dashboard', component: CaseDashboardComponent },
      { path: 'service-dashboard', component: ServiceListComponent },
      { path: 'caselisting', component: CaselistingComponent},
       { path: 'case', component: CaseComponent },
        { path: 'vendor-service-location-list', component: VendorServiceLocationListComponent } ,
        { path: 'vendor-list', component: VendorListComponent }, 
        { path: 'vendor-register', component: VendorRegisterComponent },
    ]
  },
  {
    path: 'accountant',
    component: AccountantLayoutComponent,
    children: [
      { path: 'dashboard', component: AccountsLandingpageComponent },
      { path: 'accounts-table', component:AccountsAnalyticsTableComponent},
       { path: 'accounts', component: AccountListWidgetComponent},
       { path: 'casetable', component:CaseTableWidgetComponent },
       { path: 'service-dashboard', component:ServiceListComponent},
        { path: 'vendor-list', component: VendorListComponent },
        { path: 'vendor-service-location-list', component: VendorServiceLocationListComponent},
        { path: 'accounts-analytics', component:AccountsAnalyticsComponent}
    ]
  },
{
  path: 'teamleader',
  component: TeamleaderLayoutComponent,  // Add this layout component
  children: [
    { path: 'teamleader-landing', component: TeamleaderLandingComponent },
  ]
},
];




@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}



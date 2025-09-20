// src/app/admin/admin.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CaseListComponent } from './case-list/case-list.component';
import { RouterModule } from '@angular/router';
import { CaseTableWidgetComponent } from './case-table-widget/case-table-widget.component';
import { SharedModule } from '../shared/shared.module';
import { PoolCasesComponent } from './pool-cases/pool-cases.component';
import { ServiceHistoryWidgetComponent } from './service-history-widget/service-history-widget.component';
import { ServiceCommunicationFeedComponent } from './service-communication-feed/service-communication-feed.component';
import { CompanyComponent } from './company/company.component';
import { ServiceTypesComponent } from './service-types/service-types.component';
import { UserSearchWidgetComponent } from './user-search-widget/user-search-widget.component';
import { Users } from 'lucide-angular';
import { UsersComponent } from './users/users.component';
import { StateComponent } from './state/state.component';
import { AccountListWidgetComponent } from './account-list-widget/account-list-widget.component';
import { AccountSearchWidgetComponent } from './account-search-widget/account-search-widget.component';
import { CaseServiceDetailsWidgetComponent } from './case-service-details-widget/case-service-details-widget.component';
import { ReportsComponent } from './reports/reports.component';



@NgModule({
  declarations: [
    CaseListComponent,
    CaseTableWidgetComponent,
    PoolCasesComponent,
    ServiceHistoryWidgetComponent,
    ServiceCommunicationFeedComponent,
    CompanyComponent,
    ServiceTypesComponent,
    UserSearchWidgetComponent,
    UsersComponent,
    StateComponent,
    AccountListWidgetComponent,
    AccountSearchWidgetComponent,
    CaseServiceDetailsWidgetComponent,
    ReportsComponent,
 
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    SharedModule
  
  ],
  exports: [
    CaseListComponent,
    AccountListWidgetComponent,
    AccountSearchWidgetComponent,
    CaseServiceDetailsWidgetComponent,
    CaseTableWidgetComponent
  ]
})
export class AdminModule { }

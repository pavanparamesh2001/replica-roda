// accounts/accounts.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AccountsAnalyticsTableComponent } from './accounts-analytics-table/accounts-analytics-table.component';
import { AccountsLandingpageComponent } from './accounts-landingpage/accounts-landingpage.component';
import { AdminModule } from '../admin/admin.module';
import { AgentModule } from '../agent/agent.module';
import { SharedModule } from '../shared/shared.module';
import { AccountsAnalyticsComponent } from './accounts-analytics/accounts-analytics.component';

@NgModule({
  declarations: [
    AccountsAnalyticsTableComponent,
    AccountsLandingpageComponent,
    AccountsAnalyticsComponent
  ],
  imports: [
    CommonModule, // This already includes CurrencyPipe and other common pipes
    FormsModule,
    ReactiveFormsModule,
    AdminModule,
    AgentModule,
    SharedModule
  ],
  exports: [
    AccountsAnalyticsTableComponent,
    AccountsLandingpageComponent
  ]
})
export class AccountsModule { }

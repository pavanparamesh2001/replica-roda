// src/app/agent/agent.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { CreateCaseComponent } from './create-case/create-case.component';
import { CaseDashboardComponent } from './case-dashboard/case-dashboard.component';
import { AgentDashboardComponent } from './agent-dashboard/agent-dashboard.component';
import { SearchServiceWidgetComponent } from './search-service-widget/search-service-widget.component';
import { ServiceListWidgetComponent } from './service-list-widget/service-list-widget.component';
import { ServiceListComponent } from './service-list/service-list.component';
import { CaselistingComponent } from './caselisting/caselisting.component';

import { SharedModule } from '../shared/shared.module';
import { CaseComponent } from './case/case.component';
import { VendorServiceLocationSearchWidgetComponent } from './vendor-service-location-search-widget/vendor-service-location-search-widget.component';
import { VendorServiceLocationListComponent } from './vendor-service-location-list/vendor-service-location-list.component';
import { VendorServiceLocationListWidgetComponent } from './vendor-service-location-list-widget/vendor-service-location-list-widget.component';



@NgModule({
  declarations: [
    CreateCaseComponent,
    CaseDashboardComponent,
    AgentDashboardComponent,
    SearchServiceWidgetComponent,
    ServiceListWidgetComponent,
    ServiceListComponent,
    CaselistingComponent,
    CaseComponent,
    VendorServiceLocationSearchWidgetComponent,
    VendorServiceLocationListComponent,
    VendorServiceLocationListWidgetComponent,
    
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    SharedModule
  ],
  exports: [
    CreateCaseComponent,
    AgentDashboardComponent,
    ServiceListComponent,
    VendorServiceLocationListComponent
    
  ]
})
export class AgentModule {}

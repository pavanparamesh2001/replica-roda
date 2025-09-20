// src/app/shared/shared.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { MyCaseListWidgetComponent } from './my-case-list-widget/my-case-list-widget.component';
import { SearchMyCasesWidgetComponent } from './search-my-cases-widget/search-my-cases-widget.component';
import { CaselistingWidgetComponent } from './caselisting-widget/caselisting-widget.component';
import { CaseHistoryWidgetComponent } from './case-history-widget/case-history-widget.component';
import { CommunicationFeedComponent } from './communication-feed/communication-feed.component';
import { VendorRegisterComponent } from './vendor-register/vendor-register.component';
import { VendorListComponent } from './vendor-list/vendor-list.component';
import { VendorSearchWidgetComponent } from './vendor-search-widget/vendor-search-widget.component';
import { VendorlistWidgetComponent } from './vendorlist-widget/vendorlist-widget.component';
import { PolicySearchWidgetComponent } from './policy-search-widget/policy-search-widget.component';
import { PolicySearchAddCaseComponent } from './policy-search-add-case/policy-search-add-case.component';

@NgModule({
  declarations: [
    MyCaseListWidgetComponent,
    SearchMyCasesWidgetComponent,
    CaselistingWidgetComponent,
    CaseHistoryWidgetComponent,
    CommunicationFeedComponent,
    VendorRegisterComponent,
    VendorListComponent,
    VendorSearchWidgetComponent,
    VendorlistWidgetComponent,
    PolicySearchWidgetComponent,
    PolicySearchAddCaseComponent // Added to declarations
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ReactiveFormsModule,
  ],
  exports: [
    // Components
    MyCaseListWidgetComponent,
    SearchMyCasesWidgetComponent,
    CaseHistoryWidgetComponent,
    CommunicationFeedComponent,
    VendorRegisterComponent,
    VendorListComponent,
    VendorlistWidgetComponent,
    VendorSearchWidgetComponent,
    PolicySearchWidgetComponent,
    PolicySearchAddCaseComponent, // Added to exports - this is crucial!
    
    // Modules (so other modules don't need to import them separately)
    FormsModule,
    CommonModule,
    ReactiveFormsModule
  ]
})
export class SharedModule {}





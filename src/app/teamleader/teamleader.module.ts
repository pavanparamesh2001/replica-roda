import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { TeamleaderLandingComponent } from './teamleader-landing/teamleader-landing.component';
import { PendingCancellationCasesComponent } from './pending-cancellation-cases/pending-cancellation-cases.component';
import { PendingCaseSearchComponent } from './pending-case-search/pending-case-search.component';

@NgModule({
  declarations: [
    TeamleaderLandingComponent,
    PendingCancellationCasesComponent,
    PendingCaseSearchComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule
  ],
  exports: [
    TeamleaderLandingComponent
  ]
})
export class TeamleaderModule { }



import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { AuthenticationModule } from './authentication/authentication.module';
import { SharedModule } from './shared/shared.module';
import { AgentModule } from './agent/agent.module';
import { AdminModule } from './admin/admin.module';
import { AccountsModule } from './accounts/account.module';
import { TeamleaderModule } from './teamleader/teamleader.module';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { MainDashboardComponent } from './admin/main-dashboard/main-dashboard.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { AdminSidebarComponent } from './layout/admin-sidebar/admin-sidebar.component';
import { AgentSidebarComponent } from './layout/agent-sidebar/agent-sidebar.component';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { AgentLayoutComponent } from './layout/agent-layout/agent-layout.component';
import { AccountantLayoutComponent } from './layout/accountant-layout/accountant-layout.component';
import { AccountantSidebarComponent } from './layout/accountant-sidebar/accountant-sidebar.component';
import { TeamleaderSidebarComponent } from './layout/teamleader-sidebar/teamleader-sidebar.component';
import { TeamleaderLayoutComponent } from './layout/teamleader-layout/teamleader-layout.component';
import { AgentService } from './services/agent.service';



@NgModule({
  declarations: [
    AppComponent,
    AdminDashboardComponent,
    MainDashboardComponent,
    MainLayoutComponent,
    AdminSidebarComponent,
    AgentSidebarComponent,
    AdminLayoutComponent,
    AgentLayoutComponent,
    AccountantLayoutComponent,
    AccountantSidebarComponent,
    TeamleaderSidebarComponent,
    TeamleaderLayoutComponent,
   
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    ReactiveFormsModule,
     HttpClientModule, 
    FormsModule,
    AuthenticationModule,
    SharedModule,
    AgentModule,
    AdminModule,
    AccountsModule,
    TeamleaderModule
  ],
  providers: [  AgentService],
  
  bootstrap: [AppComponent]
})
export class AppModule { }
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentSidebarComponent } from './agent-sidebar.component';

describe('AgentSidebarComponent', () => {
  let component: AgentSidebarComponent;
  let fixture: ComponentFixture<AgentSidebarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AgentSidebarComponent]
    });
    fixture = TestBed.createComponent(AgentSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

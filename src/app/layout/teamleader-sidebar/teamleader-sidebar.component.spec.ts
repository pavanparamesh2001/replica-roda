import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamleaderSidebarComponent } from './teamleader-sidebar.component';

describe('TeamleaderSidebarComponent', () => {
  let component: TeamleaderSidebarComponent;
  let fixture: ComponentFixture<TeamleaderSidebarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TeamleaderSidebarComponent]
    });
    fixture = TestBed.createComponent(TeamleaderSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

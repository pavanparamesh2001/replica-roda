import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamleaderLandingComponent } from './teamleader-landing.component';

describe('TeamleaderLandingComponent', () => {
  let component: TeamleaderLandingComponent;
  let fixture: ComponentFixture<TeamleaderLandingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TeamleaderLandingComponent]
    });
    fixture = TestBed.createComponent(TeamleaderLandingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

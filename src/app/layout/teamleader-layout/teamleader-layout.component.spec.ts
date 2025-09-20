import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamleaderLayoutComponent } from './teamleader-layout.component';

describe('TeamleaderLayoutComponent', () => {
  let component: TeamleaderLayoutComponent;
  let fixture: ComponentFixture<TeamleaderLayoutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TeamleaderLayoutComponent]
    });
    fixture = TestBed.createComponent(TeamleaderLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

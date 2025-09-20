import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseServiceDetailsWidgetComponent } from './case-service-details-widget.component';

describe('CaseServiceDetailsWidgetComponent', () => {
  let component: CaseServiceDetailsWidgetComponent;
  let fixture: ComponentFixture<CaseServiceDetailsWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CaseServiceDetailsWidgetComponent]
    });
    fixture = TestBed.createComponent(CaseServiceDetailsWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

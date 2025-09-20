import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseHistoryWidgetComponent } from './case-history-widget.component';

describe('CaseHistoryWidgetComponent', () => {
  let component: CaseHistoryWidgetComponent;
  let fixture: ComponentFixture<CaseHistoryWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CaseHistoryWidgetComponent]
    });
    fixture = TestBed.createComponent(CaseHistoryWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

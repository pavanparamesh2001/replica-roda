import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseTableWidgetComponent } from './case-table-widget.component';

describe('CaseTableWidgetComponent', () => {
  let component: CaseTableWidgetComponent;
  let fixture: ComponentFixture<CaseTableWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CaseTableWidgetComponent]
    });
    fixture = TestBed.createComponent(CaseTableWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

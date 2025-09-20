import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaselistingWidgetComponent } from './caselisting-widget.component';

describe('CaselistingWidgetComponent', () => {
  let component: CaselistingWidgetComponent;
  let fixture: ComponentFixture<CaselistingWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CaselistingWidgetComponent]
    });
    fixture = TestBed.createComponent(CaselistingWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

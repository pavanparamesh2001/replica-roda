import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceHistoryWidgetComponent } from './service-history-widget.component';

describe('ServiceHistoryWidgetComponent', () => {
  let component: ServiceHistoryWidgetComponent;
  let fixture: ComponentFixture<ServiceHistoryWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServiceHistoryWidgetComponent]
    });
    fixture = TestBed.createComponent(ServiceHistoryWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

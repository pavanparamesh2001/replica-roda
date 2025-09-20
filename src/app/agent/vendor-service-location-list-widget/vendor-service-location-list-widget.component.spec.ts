import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VendorServiceLocationListWidgetComponent } from './vendor-service-location-list-widget.component';

describe('VendorServiceLocationListWidgetComponent', () => {
  let component: VendorServiceLocationListWidgetComponent;
  let fixture: ComponentFixture<VendorServiceLocationListWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VendorServiceLocationListWidgetComponent]
    });
    fixture = TestBed.createComponent(VendorServiceLocationListWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VendorServiceLocationSearchWidgetComponent } from './vendor-service-location-search-widget.component';

describe('VendorServiceLocationSearchWidgetComponent', () => {
  let component: VendorServiceLocationSearchWidgetComponent;
  let fixture: ComponentFixture<VendorServiceLocationSearchWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VendorServiceLocationSearchWidgetComponent]
    });
    fixture = TestBed.createComponent(VendorServiceLocationSearchWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VendorServiceLocationListComponent } from './vendor-service-location-list.component';

describe('VendorServiceLocationListComponent', () => {
  let component: VendorServiceLocationListComponent;
  let fixture: ComponentFixture<VendorServiceLocationListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VendorServiceLocationListComponent]
    });
    fixture = TestBed.createComponent(VendorServiceLocationListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VendorlistWidgetComponent } from './vendorlist-widget.component';

describe('VendorlistWidgetComponent', () => {
  let component: VendorlistWidgetComponent;
  let fixture: ComponentFixture<VendorlistWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VendorlistWidgetComponent]
    });
    fixture = TestBed.createComponent(VendorlistWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VendorSearchWidgetComponent } from './vendor-search-widget.component';

describe('VendorSearchWidgetComponent', () => {
  let component: VendorSearchWidgetComponent;
  let fixture: ComponentFixture<VendorSearchWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VendorSearchWidgetComponent]
    });
    fixture = TestBed.createComponent(VendorSearchWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

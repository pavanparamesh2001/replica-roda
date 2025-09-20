import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicySearchWidgetComponent } from './policy-search-widget.component';

describe('PolicySearchWidgetComponent', () => {
  let component: PolicySearchWidgetComponent;
  let fixture: ComponentFixture<PolicySearchWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PolicySearchWidgetComponent]
    });
    fixture = TestBed.createComponent(PolicySearchWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

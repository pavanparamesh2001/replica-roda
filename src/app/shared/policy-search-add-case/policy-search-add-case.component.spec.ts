import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicySearchAddCaseComponent } from './policy-search-add-case.component';

describe('PolicySearchAddCaseComponent', () => {
  let component: PolicySearchAddCaseComponent;
  let fixture: ComponentFixture<PolicySearchAddCaseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PolicySearchAddCaseComponent]
    });
    fixture = TestBed.createComponent(PolicySearchAddCaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingCaseSearchComponent } from './pending-case-search.component';

describe('PendingCaseSearchComponent', () => {
  let component: PendingCaseSearchComponent;
  let fixture: ComponentFixture<PendingCaseSearchComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PendingCaseSearchComponent]
    });
    fixture = TestBed.createComponent(PendingCaseSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

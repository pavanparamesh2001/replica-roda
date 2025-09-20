import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingCancellationCasesComponent } from './pending-cancellation-cases.component';

describe('PendingCancellationCasesComponent', () => {
  let component: PendingCancellationCasesComponent;
  let fixture: ComponentFixture<PendingCancellationCasesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PendingCancellationCasesComponent]
    });
    fixture = TestBed.createComponent(PendingCancellationCasesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

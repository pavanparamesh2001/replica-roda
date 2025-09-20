import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoolCasesComponent } from './pool-cases.component';

describe('PoolCasesComponent', () => {
  let component: PoolCasesComponent;
  let fixture: ComponentFixture<PoolCasesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PoolCasesComponent]
    });
    fixture = TestBed.createComponent(PoolCasesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

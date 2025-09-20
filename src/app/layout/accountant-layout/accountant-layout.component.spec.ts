import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountantLayoutComponent } from './accountant-layout.component';

describe('AccountantLayoutComponent', () => {
  let component: AccountantLayoutComponent;
  let fixture: ComponentFixture<AccountantLayoutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AccountantLayoutComponent]
    });
    fixture = TestBed.createComponent(AccountantLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

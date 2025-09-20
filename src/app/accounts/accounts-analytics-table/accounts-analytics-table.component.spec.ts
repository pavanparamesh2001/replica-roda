import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountsAnalyticsTableComponent } from './accounts-analytics-table.component';

describe('AccountsAnalyticsTableComponent', () => {
  let component: AccountsAnalyticsTableComponent;
  let fixture: ComponentFixture<AccountsAnalyticsTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AccountsAnalyticsTableComponent]
    });
    fixture = TestBed.createComponent(AccountsAnalyticsTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

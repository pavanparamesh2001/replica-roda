import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountsAnalyticsComponent } from './accounts-analytics.component';

describe('AccountsAnalyticsComponent', () => {
  let component: AccountsAnalyticsComponent;
  let fixture: ComponentFixture<AccountsAnalyticsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AccountsAnalyticsComponent]
    });
    fixture = TestBed.createComponent(AccountsAnalyticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

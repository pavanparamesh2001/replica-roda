import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountsLandingpageComponent } from './accounts-landingpage.component';

describe('AccountsLandingpageComponent', () => {
  let component: AccountsLandingpageComponent;
  let fixture: ComponentFixture<AccountsLandingpageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AccountsLandingpageComponent]
    });
    fixture = TestBed.createComponent(AccountsLandingpageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

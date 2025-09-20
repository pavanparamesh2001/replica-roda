import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountListWidgetComponent } from './account-list-widget.component';

describe('AccountListWidgetComponent', () => {
  let component: AccountListWidgetComponent;
  let fixture: ComponentFixture<AccountListWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AccountListWidgetComponent]
    });
    fixture = TestBed.createComponent(AccountListWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

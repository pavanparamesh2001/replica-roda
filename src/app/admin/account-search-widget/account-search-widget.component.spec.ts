import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountSearchWidgetComponent } from './account-search-widget.component';

describe('AccountSearchWidgetComponent', () => {
  let component: AccountSearchWidgetComponent;
  let fixture: ComponentFixture<AccountSearchWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AccountSearchWidgetComponent]
    });
    fixture = TestBed.createComponent(AccountSearchWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

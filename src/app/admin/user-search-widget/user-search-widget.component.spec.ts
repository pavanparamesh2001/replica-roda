import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserSearchWidgetComponent } from './user-search-widget.component';

describe('UserSearchWidgetComponent', () => {
  let component: UserSearchWidgetComponent;
  let fixture: ComponentFixture<UserSearchWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UserSearchWidgetComponent]
    });
    fixture = TestBed.createComponent(UserSearchWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

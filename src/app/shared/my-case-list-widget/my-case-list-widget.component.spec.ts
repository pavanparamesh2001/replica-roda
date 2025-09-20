import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyCaseListWidgetComponent } from './my-case-list-widget.component';

describe('MyCaseListWidgetComponent', () => {
  let component: MyCaseListWidgetComponent;
  let fixture: ComponentFixture<MyCaseListWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MyCaseListWidgetComponent]
    });
    fixture = TestBed.createComponent(MyCaseListWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

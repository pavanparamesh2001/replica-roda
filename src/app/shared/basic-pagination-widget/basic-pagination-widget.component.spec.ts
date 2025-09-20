import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicPaginationWidgetComponent } from './basic-pagination-widget.component';

describe('BasicPaginationWidgetComponent', () => {
  let component: BasicPaginationWidgetComponent;
  let fixture: ComponentFixture<BasicPaginationWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BasicPaginationWidgetComponent]
    });
    fixture = TestBed.createComponent(BasicPaginationWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

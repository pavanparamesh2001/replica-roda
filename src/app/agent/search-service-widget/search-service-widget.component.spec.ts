import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchServiceWidgetComponent } from './search-service-widget.component';

describe('SearchServiceWidgetComponent', () => {
  let component: SearchServiceWidgetComponent;
  let fixture: ComponentFixture<SearchServiceWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SearchServiceWidgetComponent]
    });
    fixture = TestBed.createComponent(SearchServiceWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

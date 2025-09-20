import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchMyCasesWidgetComponent } from './search-my-cases-widget.component';

describe('SearchMyCasesWidgetComponent', () => {
  let component: SearchMyCasesWidgetComponent;
  let fixture: ComponentFixture<SearchMyCasesWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SearchMyCasesWidgetComponent]
    });
    fixture = TestBed.createComponent(SearchMyCasesWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

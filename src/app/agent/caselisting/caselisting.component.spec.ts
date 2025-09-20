import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaselistingComponent } from './caselisting.component';

describe('CaselistingComponent', () => {
  let component: CaselistingComponent;
  let fixture: ComponentFixture<CaselistingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CaselistingComponent]
    });
    fixture = TestBed.createComponent(CaselistingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

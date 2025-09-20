import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunicationFeedComponent } from './communication-feed.component';

describe('CommunicationFeedComponent', () => {
  let component: CommunicationFeedComponent;
  let fixture: ComponentFixture<CommunicationFeedComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CommunicationFeedComponent]
    });
    fixture = TestBed.createComponent(CommunicationFeedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

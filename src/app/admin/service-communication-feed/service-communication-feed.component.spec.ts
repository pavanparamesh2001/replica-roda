import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceCommunicationFeedComponent } from './service-communication-feed.component';

describe('ServiceCommunicationFeedComponent', () => {
  let component: ServiceCommunicationFeedComponent;
  let fixture: ComponentFixture<ServiceCommunicationFeedComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServiceCommunicationFeedComponent]
    });
    fixture = TestBed.createComponent(ServiceCommunicationFeedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

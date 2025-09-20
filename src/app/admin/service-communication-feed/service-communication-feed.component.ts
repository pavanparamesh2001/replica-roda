import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-service-communication-feed',
  templateUrl: './service-communication-feed.component.html',
  styleUrls: ['./service-communication-feed.component.css'],
})
export class ServiceCommunicationFeedComponent implements OnInit {
  @Input() serviceId: string = '';

  serviceComment: string = '';
  communicationFeedDataofService: any[] = [];

  isloading: boolean = false;

  ngOnInit(): void {
    // Dummy comments for display only
    this.communicationFeedDataofService = [
      {
        comment: 'Customer contacted. Technician dispatched.',
        createdAt: new Date(),
        user: { name: 'Agent Smith', roles: ['Agent'] },
      },
      {
        comment: 'Vendor reached the location.',
        createdAt: new Date(),
        user: { name: 'Vendor John', roles: ['Vendor'] },
      },
    ];
  }

  saveServiceComment(): void {
    if (!this.serviceComment.trim()) return;

    this.isloading = true;

    // Simulate adding the comment to the local array
    this.communicationFeedDataofService.push({
      comment: this.serviceComment,
      createdAt: new Date(),
      user: { name: 'You', roles: ['Agent'] },
    });

    this.serviceComment = '';
    this.isloading = false;
  }
}

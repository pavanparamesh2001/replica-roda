import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-communication-feed',
  templateUrl: './communication-feed.component.html',
  styleUrls: ['./communication-feed.component.css']
})
export class CommunicationFeedComponent {
  @Input() caseId!: string;

  communicationFeedData: any[] = [
    {
      comment: 'Vendor was late.',
      user: { name: 'Adil', roles: ['Admin'] },
      createdAt: new Date()
    },
    {
      comment: 'Customer shared location.',
      user: { name: 'Meenakshi', roles: ['Agent'] },
      createdAt: new Date()
    }
  ];

  caseComment: string = '';
  isloading: boolean = false;

  saveCaseComment(): void {
    if (!this.caseComment.trim()) return;

    this.isloading = true;

    const newComment = {
      comment: this.caseComment,
      user: { name: 'Current User', roles: ['Agent'] },
      createdAt: new Date()
    };

    this.communicationFeedData.push(newComment);
    this.caseComment = '';
    this.isloading = false;
  }
}

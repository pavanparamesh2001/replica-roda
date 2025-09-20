import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-user-search-widget',
  templateUrl: './user-search-widget.component.html',
  styleUrls: ['./user-search-widget.component.css']
})
export class UserSearchWidgetComponent {
  @Input() email = '';
  @Input() userName = '';
  @Input() role: string | null = null;

  @Output() searchEvent = new EventEmitter();
  @Output() searcRoleEvent = new EventEmitter();

  roles = [
    { name: 'Admin', key: 'admin' },
    { name: 'Agent', key: 'agent' },
    { name: 'Quality Assurance', key: 'qa' },
    { name: 'Teamleader', key: 'teamleader' },
    { name: 'Accountant', key: 'accountant' },
  ];

  search() {
    this.role = null;
    console.log("Search clicked:", { email: this.email, userName: this.userName, role: '' });
    this.searchEvent.emit({ email: this.email, userName: this.userName, role: '' });
  }

  searcRole() {
    this.email = '';
    this.userName = '';
    console.log("Role selected:", { email: '', userName: '', role: this.role });
    this.searcRoleEvent.emit({ email: '', userName: '', role: this.role });
  }
}

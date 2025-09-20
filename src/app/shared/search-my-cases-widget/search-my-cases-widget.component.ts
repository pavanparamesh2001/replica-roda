
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-search-my-cases-widget',
  templateUrl: './search-my-cases-widget.component.html',
})
export class SearchMyCasesWidgetComponent {
  @Output() search = new EventEmitter<any>();

  filters = {
    caseId: '',
    vehicleNumber: '',
    policyNumber: '',
    contactNumber: '',
    caseSource: '',
    agent: '',
    startDate: '',
    endDate: '',
    status: ''
  };

  statusFilters = [
    { label: 'REGISTERED 21', value: 'REGISTERED', class: 'bg-blue-600' },
    { label: 'ACTIVATED 24', value: 'ACTIVATED', class: 'bg-yellow-400 text-black' },
    { label: 'INPROGRESS 16', value: 'INPROGRESS', class: 'bg-blue-800' },
    { label: 'RESOLVED 124', value: 'RESOLVED', class: 'bg-green-500' },
    { label: 'COMPLETED 89', value: 'COMPLETED', class: 'bg-green-900' },
    { label: 'CANCELLED 341', value: 'CANCELLED', class: 'bg-red-600' },
    { label: 'Reestimate Case 15', value: 'REESTIMATE', class: 'bg-amber-900' }
  ];

  emitSearch() {
    this.search.emit({ ...this.filters });
  }

  applyStatusFilter(status: string) {
    this.filters.status = status;
    this.emitSearch();
  }
}

import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-service-list-widget',
  templateUrl: './service-list-widget.component.html',
})
export class ServiceListWidgetComponent {
  @Input() caseServices: any[] = []; // 👈 Accepts data from parent
  @Output() accessService = new EventEmitter<any>(); // 👈 Emits service when clicked

  tableHeaders: string[] = [
    'Service ID',
    'Case ID',
    'Vendor Name',
    'Service Name',
    'Case Source',
    'Payment Status',
    'Created At',
    'Amount',
  ];

  statusBadgeClass(status: string) {
    return {
      'bg-yellow-400': status === 'ASSIGNED',
      'bg-blue-400': status === 'ARRIVED',
      'bg-green-600': status === 'RESOLVED',
      'bg-red-700': status === 'UNRESOLVED',
      'bg-yellow-100': status === 'PAYMENTREADY',
      'bg-green-300': status === 'PAYMENTDONE',
      'bg-red-400': status === 'PAYMENTREESTIMATE',
      'bg-green-200': status === 'PAYMENTVERIFIED',
      'bg-blue-800': status === 'COMPLETED',
    };
  }

  onAction(service: any) {
    this.accessService.emit(service); // 👈 Send to parent
  }
}


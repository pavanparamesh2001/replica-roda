import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-search-service-widget',
  templateUrl: './search-service-widget.component.html',
  styleUrls: ['./search-service-widget.component.css']
})
export class SearchServiceWidgetComponent implements OnInit {

  @Input() caseServiceId = '';
  @Input() caseID = '';
  @Input() serviceId = '';
  @Input() endDate = '';
  @Input() vendorName = '';
  @Input() startDate = '';
  @Input() status = '';
  @Input() vendorCode = '';

  @Output() searchEvent = new EventEmitter();

  selectedDpStatus = 'status';

  serviceStatus = [
    { name: 'ASSIGNED' },
    { name: 'ARRIVED' },
    { name: 'RESOLVED' },
    { name: 'UNRESOLVED' },
    { name: 'PAYMENTREADY' },
    { name: 'PAYMENTVERIFIED' },
    { name: 'PAYMENTDONE' },
    { name: 'PAYMENTREESTIMATE' },
    { name: 'COMPLETED' },
  ];

  serviceCategories = [
    { name: 'Electrician' },
    { name: 'Plumber' },
    { name: 'Cleaner' },
    { name: 'Technician' }
  ];

  ngOnInit(): void {}

  search() {
    this.searchEvent.emit({
      serviceId: this.serviceId,
      vendorName: this.vendorName,
      status: this.status,
      vendorCode: this.vendorCode,
      startDate: this.startDate,
      endDate: this.endDate,
      caseServiceId: this.caseServiceId,
      caseID: this.caseID
    });
  }

  onChangeService(event: any) {
    this.serviceId = event.target.value;
    this.search();
  }

  onChangeStatus(event: any) {
    this.status = event.target.value;
    this.search();
  }

  clear() {
    this.serviceId = '';
    this.vendorName = '';
    this.status = '';
    this.vendorCode = '';
    this.startDate = '';
    this.endDate = '';
    this.caseServiceId = '';
    this.caseID = '';
    this.selectedDpStatus = 'Status';
    this.search();
  }
}

import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-account-search-widget',
  templateUrl: './account-search-widget.component.html',
  styleUrls: ['./account-search-widget.component.css']
})
export class AccountSearchWidgetComponent implements OnInit {

  @Input() caseServiceId = '';
  @Input() caseID = '';
  @Input() serviceId = '';
  @Input() endDate = '';
  @Input() vendorName = '';
  @Input() startDate = '';
  @Input() status = '';
  @Input() vendorCode = '';

  @Output() searchEvent = new EventEmitter();
  
  selectedDpStatus = 'Status';

  // Mock service categories - replace with your actual data
  serviceCategories = [
    { name: '2W FBT', value: '2W FBT' },
    { name: '2W ROS', value: '2W ROS' },
    { name: '4W FBT', value: '4W FBT' },
    { name: '4W ROS', value: '4W ROS' }
  ];

  paymentStatus = [
    { name: 'PAYMENTREADY', value: 'PAYMENTREADY' },
    { name: 'PAYMENTVERIFIED', value: 'PAYMENTVERIFIED' },
    { name: 'PAYMENTDONE', value: 'PAYMENTDONE' },
    { name: 'PAYMENTREESTIMATE', value: 'PAYMENTREESTIMATE'}
  ];

  constructor() { }

  ngOnInit(): void {
    // Component initialization
  }

  search(): void {
    const searchData = {
      serviceId: this.serviceId,
      vendorName: this.vendorName,
      status: this.status,
      vendorCode: this.vendorCode,
      startDate: this.startDate,
      endDate: this.endDate,
      caseServiceId: this.caseServiceId,
      caseID: this.caseID
    };
    this.searchEvent.emit(searchData);
  }

  onChangeService(event: any): void {
    this.serviceId = event.target.value;
    this.search();
  }

  onChangeStatus(event: any): void {
    this.status = event.target.value;
    this.selectedDpStatus = event.target.value; // Update selected status display
    this.search();
  }

  clear(): void {
    this.serviceId = '';
    this.vendorName = '';
    this.status = '';
    this.vendorCode = '';
    this.selectedDpStatus = 'Status';
    this.startDate = '';
    this.endDate = '';
    this.caseServiceId = '';
    this.caseID = '';
    this.search();
  }
}

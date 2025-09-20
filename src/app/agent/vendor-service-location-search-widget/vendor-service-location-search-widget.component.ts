import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-vendor-service-location-search-widget',
  templateUrl: './vendor-service-location-search-widget.component.html',
  styleUrls: ['./vendor-service-location-search-widget.component.css'],
})
export class VendorServiceLocationSearchWidgetComponent {
  @Input() branchName: string = '';
  @Input() contactNo: string = '';
  @Input() vendorCode: string = '';
  @Input() active: boolean = false;
  @Input() serviceType: string = '';
  @Input() state: string = '';
  @Input() district: string = '';
  @Input() location: string = '';
  @Input() states: any[] = [];

  @Output() searchEvent = new EventEmitter<any>();

  vendorStatus = [
    { key: 'active', name: 'Active' },
    { key: 'inactive', name: 'Inactive' },
  ];
  serviceCategories = [
    { _id: '1', name: 'Towing' },
    { _id: '2', name: 'Battery' },
  ];
  districts = [
    { _id: 'BLR', name: 'Bangalore' },
    { _id: 'MUM', name: 'Mumbai' },
  ];

  onChangedstatus(event: any) {
    this.active = event.target.value === 'active';
  }

  onChangeService(event: any) {
    this.serviceType = event.target.value;
  }

  onChangestate(event: any) {
    this.state = event.target.value;
  }

  onChangedistrict(event: any) {
    this.district = event.target.value;
  }

  search() {
    this.searchEvent.emit({
      branchName: this.branchName,
      contactNo: this.contactNo,
      vendorCode: this.vendorCode,
      active: this.active,
      serviceType: this.serviceType,
      state: this.state,
      district: this.district,
    });
  }

  clear() {
    this.branchName = '';
    this.contactNo = '';
    this.vendorCode = '';
    this.serviceType = '';
    this.state = '';
    this.district = '';
    this.active = false;
  }
}


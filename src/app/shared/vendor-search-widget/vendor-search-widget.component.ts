import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-vendor-search-widget',
  templateUrl: './vendor-search-widget.component.html',
  styleUrls: ['./vendor-search-widget.component.css'],
})
export class VendorSearchWidgetComponent {
  // ✅ Accept external inputs
  @Input() states: any[] = [];
  @Input() districts: any[] = [];
  @Input() vendorStatus: any[] = [];

  // ✅ Emit search filter values to parent
  @Output() searchEvent = new EventEmitter<any>();

  name: string = '';
  vendorCode: string = '';
  contactNo: string = '';
  startDate: string = '';
  endDate: string = '';
  selectedState: string = '';
  selectedDistrict: string = '';
  selectedStatus: string = '';

  search() {
    const filterData = {
      name: this.name,
      vendorCode: this.vendorCode,
      contactNo: this.contactNo,
      startDate: this.startDate,
      endDate: this.endDate,
      state: this.selectedState,
      district: this.selectedDistrict,
      status: this.selectedStatus,
    };
    this.searchEvent.emit(filterData);
  }

  clear() {
    this.name = '';
    this.vendorCode = '';
    this.contactNo = '';
    this.startDate = '';
    this.endDate = '';
    this.selectedState = '';
    this.selectedDistrict = '';
    this.selectedStatus = '';
  }

  onChangestate(event: any) {
    this.selectedState = event.target.value;
  }

  onChangedistrict(event: any) {
    this.selectedDistrict = event.target.value;
  }

  onChangedstatus(event: any) {
    this.selectedStatus = event.target.value;
  }
}


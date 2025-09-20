import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-vendorlist-widget',
  templateUrl: './vendorlist-widget.component.html',
  styleUrls: ['./vendorlist-widget.component.css'],
})
export class VendorlistWidgetComponent {
  @Input() vendors: any[] = [];
  @Output() accessCase = new EventEmitter<any>();

  searchText = '';
  filteredVendors: any[] = [];

  ngOnChanges() {
    this.filteredVendors = [...this.vendors];
  }

  filterVendors() {
    const query = this.searchText.toLowerCase();
    this.filteredVendors = this.vendors.filter(v =>
      v.name.toLowerCase().includes(query) ||
      v.vendorCode.toLowerCase().includes(query) ||
      v.contact.includes(query) ||
      v.whatsapp.includes(query) ||
      v.updatedBy.toLowerCase().includes(query)
    );
  }

  toggleStatus(vendor: any) {
    vendor.isEnabled = !vendor.isEnabled;
  }

  viewVendor(vendor: any) {
    this.accessCase.emit(vendor); // emit to parent
  }

  editVendor(vendor: any) {
    console.log('Edit:', vendor);
  }
}




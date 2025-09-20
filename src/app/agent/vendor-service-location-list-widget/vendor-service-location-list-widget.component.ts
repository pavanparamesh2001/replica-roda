import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-vendor-service-location-list-widget',
  templateUrl: './vendor-service-location-list-widget.component.html',
})
export class VendorServiceLocationListWidgetComponent {
  @Input() vendorLocationBranches: any[] = [];
  @Input() serviceDetailPopup: boolean = false; // ✅ FIX ADDED

  @Output() onNavigateServiceDetails = new EventEmitter<any>();

  copyMessage(branch: any) {
    navigator.clipboard.writeText(branch.contactNo).then(() => {
      branch.copied = true;
      setTimeout(() => {
        branch.copied = false;
      }, 2000);
    });
  }

  navigateToServiceDetails(branch: any) {
    this.onNavigateServiceDetails.emit(branch);
  }
}

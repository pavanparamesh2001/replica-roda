// accounts-analytics-table.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-accounts-analytics-table',
  templateUrl: './accounts-analytics-table.component.html',
  styleUrls: ['./accounts-analytics-table.component.css']
})
export class AccountsAnalyticsTableComponent {
  showTable = false;
  currentTableType: 'pending' | 'paid' | null = null;

  vendors = [
    { vendorName: 'Dyna Motors', vendorCode: 'RDAEKMM1073', total: 0, status: 'pending' },
    { vendorName: 'SK ENTERPRISES', vendorCode: 'RDAPKDM1575', total: 0, status: 'pending' },
    { vendorName: 'Alora Workshop', vendorCode: 'RDAKNRM746', total: 0, status: 'pending' },
    { vendorName: 'AAIR Services Private Limited', vendorCode: 'RDABGLRT1686', total: 186192.60, status: 'pending' },
    { vendorName: 'Sri Gururaghavendra trader\'s', vendorCode: 'RDABGLR607', total: 0, status: 'pending' },
    { vendorName: 'Darkdise', vendorCode: 'RDABGLR605', total: 0, status: 'pending' },
    { vendorName: 'Swaraj', vendorCode: 'RDABGLR644', total: 0, status: 'pending' },
    // Sample paid vendors - you can add more or modify as needed
    { vendorName: 'TechCorp Solutions', vendorCode: 'RDATCS1001', total: 250000.00, status: 'paid' },
    { vendorName: 'Global Services Ltd', vendorCode: 'RDAGSL2002', total: 189750.50, status: 'paid' },
    { vendorName: 'Metro Enterprises', vendorCode: 'RDAME3003', total: 95000.25, status: 'paid' }
  ];

  /**
   * Toggle table visibility based on the type of data to show
   * @param type - 'pending' or 'paid'
   */
  toggleTableVisibility(type: 'pending' | 'paid') {
    this.showTable = true;
    this.currentTableType = type;
  }

  /**
   * Hide the table and return to analytics view
   */
  hideTable() {
    this.showTable = false;
    this.currentTableType = null;
  }

  /**
   * Get filtered vendors based on current table type
   * @returns Array of vendors based on status
   */
  getFilteredVendors() {
    if (!this.currentTableType) {
      return this.vendors;
    }
    return this.vendors.filter(vendor => vendor.status === this.currentTableType);
  }

  /**
   * Get appropriate table title based on current type
   * @returns String title for the table
   */
  getTableTitle(): string {
    switch (this.currentTableType) {
      case 'pending':
        return 'Vendor Payment Pending Details';
      case 'paid':
        return 'Vendor Payment Completed Details';
      default:
        return 'Vendor Details';
    }
  }

  /**
   * Calculate total pending amount
   * @returns Total pending amount
   */
  getTotalPendingAmount(): number {
    return this.vendors
      .filter(vendor => vendor.status === 'pending')
      .reduce((sum, vendor) => sum + vendor.total, 0);
  }

  /**
   * Calculate total paid amount
   * @returns Total paid amount
   */
  getTotalPaidAmount(): number {
    return this.vendors
      .filter(vendor => vendor.status === 'paid')
      .reduce((sum, vendor) => sum + vendor.total, 0);
  }

  /**
   * Get count of pending services
   * @returns Number of pending services
   */
  getPendingServicesCount(): number {
    return this.vendors.filter(vendor => vendor.status === 'pending').length;
  }

  /**
   * Get count of paid services
   * @returns Number of paid services
   */
  getPaidServicesCount(): number {
    return this.vendors.filter(vendor => vendor.status === 'paid').length;
  }
}

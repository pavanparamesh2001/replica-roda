


import { Component } from '@angular/core';

@Component({
  selector: 'app-vendor-service-location-list',
  templateUrl: './vendor-service-location-list.component.html',
})
export class VendorServiceLocationListComponent {
  // Search form inputs
  serviceType = '';
  state = '';
  district = '';
  location = '';
  branchName = '';
  contactNo = '';
  active = false;
  vendorCode = '';

  // Dropdown options
  states = [
    { _id: 'KA', name: 'Karnataka' },
    { _id: 'MH', name: 'Maharashtra' },
  ];

  // Data to display
  vendorLocationBranches: any[] = [
    {
      vendor: { name: 'DUMMY VENDOR', vendorCode: '123455' },
      customerName: '',
      branchName: 'parali',
      contactNo: '9847140344',
      active: true,
      createdAt: new Date('2025-06-26T11:51:00'),
      copied: false,
    },
    {
  vendor: { name: 'FAST TOWING', vendorCode: '987654' },
  customerName: 'Rahul Sharma',
  branchName: 'mumbai',
  contactNo: '9123456789',
  active: true,
  createdAt: new Date('2025-06-20T09:30:00'),
  copied: false,
},
{
  vendor: { name: 'HELP ON WHEELS', vendorCode: '112233' },
  customerName: 'Priya Verma',
  branchName: 'delhi',
  contactNo: '9988776655',
  active: false,
  createdAt: new Date('2025-06-22T15:45:00'),
  copied: true,
},
{
  vendor: { name: 'SPEEDY MECHANIC', vendorCode: '445566' },
  customerName: 'Amit Kulkarni',
  branchName: 'bangalore',
  contactNo: '9876543210',
  active: true,
  createdAt: new Date('2025-06-24T12:00:00'),
  copied: false,
},
{
  vendor: { name: 'RESQ24x7', vendorCode: '778899' },
  customerName: 'Neha Singh',
  branchName: 'hyderabad',
  contactNo: '9090909090',
  active: true,
  createdAt: new Date('2025-06-28T18:20:00'),
  copied: false,
}

  ];

  poolCasesCount = 4;
  serviceDetailPopup = false;

  searchVent(event: any) {
    console.log('Search emitted:', event);

    // You can apply filters to vendorLocationBranches here based on event values
    // Example: this.vendorLocationBranches = this.vendorLocationBranches.filter(...);
  }

  navigateCasePoolEntries() {
    console.log('Navigating to pool case entries');
    // TODO: Implement route navigation or popup for pool case entries
  }
}

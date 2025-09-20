import { Component } from '@angular/core';

@Component({
  selector: 'app-vendor-list',
  templateUrl: './vendor-list.component.html',
  styleUrls: ['./vendor-list.component.css'],
})
export class VendorListComponent {
  poolCasesCount = 3; // Example count

 

  vendors = [
  {
    vendorCode: 'RDAKAT1827',
    name: 'NS Motors',
    contact: '9535539024',
    createdAt: '11/7/2025 5:10 PM',
    whatsapp: '9535539024',
    status: 'Active',
    updatedAt: '11/7/2025 5:11 PM',
    updatedBy: 'Kiran',
    isEnabled: true,
  },
  {
    vendorCode: 'RDAKTMT1827',
    name: 'Manoj Pickup',
    contact: '9495481487',
    createdAt: '11/7/2025 1:03 PM',
    whatsapp: '9495481487',
    status: 'Active',
    updatedAt: '11/7/2025 1:03 PM',
    updatedBy: 'Alex',
    isEnabled: true,
  },
  {
    vendorCode: 'RDAKTVC1831',
    name: 'Speedy Recovery',
    contact: '9988776655',
    createdAt: '10/7/2025 9:45 AM',
    whatsapp: '9988776655',
    status: 'Inactive',
    updatedAt: '10/7/2025 10:00 AM',
    updatedBy: 'Anjali',
    isEnabled: false,
  },
  {
    vendorCode: 'RDAKQTV1832',
    name: 'Om Towing Services',
    contact: '9123456780',
    createdAt: '09/7/2025 11:20 AM',
    whatsapp: '9123456780',
    status: 'Active',
    updatedAt: '09/7/2025 12:00 PM',
    updatedBy: 'Naveen',
    isEnabled: true,
  },
  {
    vendorCode: 'RDAKBLR1833',
    name: 'Rapid Assist',
    contact: '9876543210',
    createdAt: '08/7/2025 3:30 PM',
    whatsapp: '9876543210',
    status: 'Pending',
    updatedAt: '08/7/2025 4:00 PM',
    updatedBy: 'Megha',
    isEnabled: true,
  },
  {
    vendorCode: 'RDAKHYD1834',
    name: 'Turbo Tows',
    contact: '9700011122',
    createdAt: '07/7/2025 1:15 PM',
    whatsapp: '9700011122',
    status: 'Active',
    updatedAt: '07/7/2025 1:45 PM',
    updatedBy: 'Vikram',
    isEnabled: true,
  }
];


  states = [
    { _id: '1', name: 'State A' },
    { _id: '2', name: 'State B' },
  ];

  districts = [
    { _id: '1', name: 'District A' },
    { _id: '2', name: 'District B' },
  ];

  vendorStatus = [
    { key: 'active', name: 'Active' },
    { key: 'inactive', name: 'Inactive' },
  ];

  navigateCasePoolEntries() {
    console.log('Navigating to pool cases...');
  }

  navigateToVendorRegistration() {
    console.log('Navigating to Add Vendor...');
  }

  searchVent(filterData: any) {
    console.log('Search from child component:', filterData);
    // Apply search logic or call API to filter this.vendors
  }

  accessVendor(event: any) {
    console.log('Accessed Vendor:', event);
  }

  getCurrentUser() {
    return { name: 'Admin' }; 
  }
}


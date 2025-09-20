import { Component } from '@angular/core';

@Component({
  selector: 'app-service-list',
  templateUrl: './service-list.component.html',
  styleUrls: ['./service-list.component.css']
})
export class ServiceListComponent {
poolCasesCount: any;
navigateCasePoolEntries() {
throw new Error('Method not implemented.');
}
  // Bindings for search-service-widget
  serviceId: string = '';
  caseServiceId: string = '';
  caseID: string = '';
  vendorName: string = '';
  endDate: string = '';
  status: string = '';
  vendorCode: string = '';
  startDate: string = '';

  // List to pass to service-list-widget
  caseServices: any[] = [];

  constructor() {
    // Initialize with some mock data (same format as in service-list-widget)
    this.caseServices = [
      {
        caseServiceId: 'S2SG120027',
        caseId: 'RDA25071223055',
        vendorName: 'Customer Refund - Roda',
        vendorCode: 'RODA01',
        serviceName: 'Customer Refund Towing',
        caseSource: 'RODA SUBSCRIPTION',
        status: 'ASSIGNED',
        createdAt: '12/7/2025 11:38 AM',
        amount: '₹0.00',
      },
      {
        caseServiceId: 'S2SG120026',
        caseId: 'RDA25071223084',
        vendorName: 'SV Motors Chetak ASD',
        vendorCode: 'RDACLTM1524',
        serviceName: '2W FBT',
        caseSource: 'RODA SUBSCRIPTION',
        status: 'PAYMENTREADY',
        createdAt: '12/7/2025 10:53 AM',
        amount: '₹0.00',
      }
    ];
  }

  // Triggered from search-service-widget's output
  searchVent(searchParams: any) {
    this.serviceId = searchParams.serviceId;
    this.caseServiceId = searchParams.caseServiceId;
    this.caseID = searchParams.caseID;
    this.vendorName = searchParams.vendorName;
    this.endDate = searchParams.endDate;
    this.status = searchParams.status;
    this.vendorCode = searchParams.vendorCode;
    this.startDate = searchParams.startDate;

    // Optionally filter caseServices here if implementing real search logic
    // For now, just log the search
    console.log('Search triggered with:', searchParams);
  }

  // Triggered from service-list-widget
  accessService(service: any) {
    alert(`Accessing service: ${service.caseServiceId}`);
  }
}



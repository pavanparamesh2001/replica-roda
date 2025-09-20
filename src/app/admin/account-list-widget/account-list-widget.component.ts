import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-account-list-widget',
  templateUrl: './account-list-widget.component.html',
  styleUrls: ['./account-list-widget.component.css']
})
export class AccountListWidgetComponent implements OnInit {
  
  // Pool Cases Data
  poolCasesCount: number = 3;
  
  // Search Filter Properties
  serviceId: string = '';
  caseServiceId: string = '';
  caseID: string = '';
  vendorName: string = '';
  endDate: string = '';
  status: string = '';
  vendorCode: string = '';
  startDate: string = '';

  // Modal control properties
  toggleVerificationDetails: boolean = false;
  selectedCaseService: any = null;
  caseServiceData: any = null;
  recordIndex: number = -1;

  // Mock Case Services Data with enhanced details for modal
  caseServices: any[] = [
    {
      _id: '1',
      caseServiceId: 'S25G1200012',
      caseId: 'CASE25G001',
      vendorMainBranch: {
        name: 'Cochin Recovery Services',
        vendorCode: 'RDAFKMT1582',
        contactNumber: '+91 9876543210',
        bankAccountDetails: {
          accountNo: '108501001133053',
          ifsc: 'FDRL0001085'
        }
      },
      service: {
        name: '2W FBT'
      },
      caseSource: {
        name: 'RODA SUBSCRIPTION'
      },
      status: 'PAYMENTREADY',
      createdAt: '2025-07-12T09:40:00Z',
      paymentAmount: 1200,
      accountVerification: false,
      isPaid: false,
      // Additional data for modal
      pricing: {
        baseFee: 500,
        baseKm: 10,
        extraCostPerKm: 50
      },
      location: {
        vendorLocation: '123 Marine Drive, Kochi (10.123, 76.456)',
        caseLocation: '456 MG Road, Kochi (10.789, 76.987)',
        googleDistance: 12,
        totalDistance: 14
      },
      rodaEstimate: 1000,
      additionalAmount: 200,
      gst: 18,
      dropLocation: 'Service Center, Kochi (10.654, 76.321)',
      comments: 'Additional charges for extra distance'
    },
    {
      _id: '2',
      caseServiceId: 'S25G1200010',
      caseId: 'CASE25G002',
      vendorMainBranch: {
        name: 'AMBADI AUTO ELECTRICALS',
        vendorCode: 'RDAPKDM1471',
        contactNumber: '+91 9876543211',
        bankAccountDetails: {
          accountNo: '074410100223359',
          ifsc: 'CNRB0000744'
        }
      },
      service: {
        name: '2W ROS'
      },
      caseSource: {
        name: 'RODA SUBSCRIPTION'
      },
      status: 'PAYMENTREADY',
      createdAt: '2025-07-12T09:22:00Z',
      paymentAmount: 350,
      accountVerification: false,
      isPaid: false,
      // Additional data for modal
      pricing: {
        baseFee: 300,
        baseKm: 5,
        extraCostPerKm: 25
      },
      location: {
        vendorLocation: '789 Palace Road, Thrissur (10.234, 76.567)',
        caseLocation: '321 Round North, Thrissur (10.890, 76.098)',
        googleDistance: 8,
        totalDistance: 9
      },
      rodaEstimate: 300,
      additionalAmount: 50,
      gst: 18,
      dropLocation: 'Customer Location (10.345, 76.678)',
      comments: 'Standard repair service charges'
    },
    {
      _id: '3',
      caseServiceId: 'S25G1200001',
      caseId: 'CASE25G003',
      vendorMainBranch: {
        name: 'SALI TOWING SERVICE',
        vendorCode: 'RDACITT1479',
        contactNumber: '+91 9876543212',
        bankAccountDetails: {
          accountNo: '130010001088924',
          ifsc: 'FDRL0001300'
        }
      },
      service: {
        name: '2W FBT'
      },
      caseSource: {
        name: 'RODA SUBSCRIPTION'
      },
      status: 'PAYMENTREADY',
      createdAt: '2025-07-12T07:45:00Z',
      paymentAmount: 1664,
      accountVerification: false,
      isPaid: false,
      // Additional data for modal
      pricing: {
        baseFee: 800,
        baseKm: 15,
        extraCostPerKm: 60
      },
      location: {
        vendorLocation: '456 NH Bypass, Calicut (11.123, 75.456)',
        caseLocation: '789 Beach Road, Calicut (11.789, 75.987)',
        googleDistance: 20,
        totalDistance: 22
      },
      rodaEstimate: 1400,
      additionalAmount: 264,
      gst: 18,
      dropLocation: 'Garage Location (11.654, 75.321)',
      comments: 'Emergency towing with additional distance charges'
    }
  ];

  constructor() { }

  ngOnInit(): void {
    this.loadCaseServices();
  }

  loadCaseServices(): void {
    console.log('Case services loaded:', this.caseServices);
  }

  navigateCasePoolEntries(): void {
    console.log('Navigate to pool cases');
  }

  searchEvent(searchData: any): void {
    console.log('Search event received:', searchData);
    this.serviceId = searchData.serviceId || '';
    this.caseServiceId = searchData.caseServiceId || '';
    this.caseID = searchData.caseID || '';
    this.vendorName = searchData.vendorName || '';
    this.endDate = searchData.endDate || '';
    this.status = searchData.status || '';
    this.vendorCode = searchData.vendorCode || '';
    this.startDate = searchData.startDate || '';
    
    this.performSearch(searchData);
  }

  performSearch(searchData: any): void {
    console.log('Performing search with:', searchData);
    
    let filteredServices = [...this.caseServices];
    
    if (searchData.serviceId) {
      filteredServices = filteredServices.filter(service => 
        service.caseServiceId.toLowerCase().includes(searchData.serviceId.toLowerCase())
      );
    }
    
    if (searchData.vendorName) {
      filteredServices = filteredServices.filter(service => 
        service.vendorMainBranch.name.toLowerCase().includes(searchData.vendorName.toLowerCase())
      );
    }
    
    if (searchData.vendorCode) {
      filteredServices = filteredServices.filter(service => 
        service.vendorMainBranch.vendorCode.toLowerCase().includes(searchData.vendorCode.toLowerCase())
      );
    }
    
    if (searchData.status) {
      filteredServices = filteredServices.filter(service => 
        service.status === searchData.status
      );
    }
  }

  openServiceDetails(serviceId: string): void {
    console.log('Opening service details for:', serviceId);
  }

  viewVendorDetails(serviceData: any): void {
    console.log('Viewing vendor details for:', serviceData);
  }

  // Updated method to properly set modal data
  openVerificationDialogue(serviceData: any, index: number): void {
    console.log('Opening verification dialogue for:', serviceData);
    
    // Set all necessary properties for the modal
    this.selectedCaseService = serviceData;
    this.caseServiceData = { ...serviceData }; // Create a copy to avoid reference issues
    this.recordIndex = index;
    this.toggleVerificationDetails = true;
    
    console.log('Modal data set:', {
      recordIndex: this.recordIndex,
      caseServiceData: this.caseServiceData,
      toggleVerificationDetails: this.toggleVerificationDetails
    });
  }

  onCloseModal(): void {
    console.log('Closing modal');
    this.toggleVerificationDetails = false;
    this.selectedCaseService = null;
    this.caseServiceData = null;
    this.recordIndex = -1;
  }

  onVerifyCase(caseData: any): void {
    console.log('Verifying case:', caseData);
    
    if (this.recordIndex !== -1 && this.recordIndex < this.caseServices.length) {
      this.caseServices[this.recordIndex].accountVerification = true;
      this.caseServices[this.recordIndex].status = 'PAYMENTVERIFIED';
      console.log('Account verified for:', caseData.caseServiceId || caseData.caseId);
    }
    
    this.onCloseModal();
  }

  onReestimateData(caseData: any): void {
    console.log('Re-estimating case:', caseData);
    
    if (this.recordIndex !== -1 && this.recordIndex < this.caseServices.length) {
      this.caseServices[this.recordIndex].status = 'PAYMENTREESTIMATE';
      console.log('Re-estimate requested for:', caseData.caseServiceId || caseData.caseId);
    }
    
    this.onCloseModal();
  }

  openPaymentDialogue(serviceData: any): void {
    console.log('Opening payment dialogue for:', serviceData);
    
    // Mock payment success with delay
    setTimeout(() => {
      const index = this.caseServices.findIndex(s => s._id === serviceData._id);
      if (index !== -1) {
        this.caseServices[index].isPaid = true;
        this.caseServices[index].status = 'PAYMENTDONE';
        console.log('Payment completed for:', serviceData.caseServiceId);
      }
    }, 2000);
  }

  getStatusColorClass(status: string): string {
    switch (status) {
      case 'PAYMENTREADY':
        return 'bg-yellow-100 text-black';
      case 'PAYMENTDONE':
        return 'bg-green-500 text-white';
      case 'PAYMENTREESTIMATE':
        return 'bg-red-400 text-white';
      case 'PAYMENTVERIFIED':
        return 'bg-green-200 text-black';
      default:
        return 'bg-yellow-200 text-black';
    }
  }
}
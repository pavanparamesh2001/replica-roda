// pool-cases.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-pool-cases',
  templateUrl: './pool-cases.component.html',
  styleUrls: ['./pool-cases.component.css']
})
export class PoolCasesComponent {
  filterCasePool = {
    case_id: '',
    vehicleNumber: '',
    policyNumber: '',
    contactNumber: ''
  };

  casePoolTypeCounts = {
    rocCount: 2,
    realCount: 1,
    lowCount: 1,
    allCount: 4
  };

  openCasePoolEntries = [
    {
      caseId: {
        caseId: 'CASE001',
        status: 'ROC'
      },
      transferRemarks: 'Vehicle breakdown near highway',
      transferredBy: {
        name: 'John Doe'
      },
      casePoolType: 'ROC'
    },
    {
      caseId: {
        caseId: 'CASE002',
        status: 'REAL'
      },
      transferRemarks: 'Battery issue reported',
      transferredBy: {
        name: 'Alice Smith'
      },
      casePoolType: 'REAL'
    },
    {
      caseId: {
        caseId: 'CASE003',
        status: 'LOW'
      },
      transferRemarks: 'Towing needed',
      transferredBy: {
        name: 'Bob Lee'
      },
      casePoolType: 'LOW'
    },
    {
      caseId: {
        caseId: 'CASE004',
        status: 'COMPLETED'
      },
      transferRemarks: 'Service completed successfully',
      transferredBy: {
        name: 'Mary Jane'
      },
      casePoolType: 'ROC'
    }
  ];

  // Modal Data
  detailPageDialog = false;
  selectedCase: any = null;
  showModal = false;

  caseServiceHistory: boolean = false;

  caseService = [
    {
      _id: 'svc-001',
      caseServiceId: 'SRV001',
      service: {
        name: 'Towing',
        description: 'Towing the vehicle to nearest garage',
        createdAt: new Date()
      },
      issue: 'Engine Overheating',
      vendor: {
        vendor: {
          name: 'Vendor A',
          vendorCode: 'V001',
          contactPerson: 'Rajesh Kumar',
          contactNo: { primary: '9876543210' },
          createdBy: { name: 'Support Agent' }
        }
      },
      paymentMode: 'Cash',
      paymentStatus: 'Pending',
      paymentAmount: 1500
    }
  ];

  statusSeriveLogList = [
    {
      status: 'ASSIGNED',
      updatedAt: new Date(),
      user: { name: 'Agent A' },
      referenceId: {
        serviceRemarks: 'Assigned for breakdown service'
      }
    },
    {
      status: 'ARRIVED',
      updatedAt: new Date(),
      user: { name: 'Agent B' },
      referenceId: {
        arrivedAtRemarks: 'Reached customer location'
      }
    },
    {
      status: 'RESOLVED',
      updatedAt: new Date(),
      user: { name: 'Agent C' },
      referenceId: {
        resolvedAtRemarks: 'Issue resolved at site'
      }
    }
  ];

  caseState = 'Kerala';
  caseDistrict = 'Thrissur';
  dealerName = 'Sample Dealer';

  policyData = {
    policyNumber: 'POL123456',
    startDate: '2023-01-01',
    endDate: '2024-01-01'
  };

  statusLogList = [
    { 
      status: 'REG', 
      date: '2025-08-01 10:00',
      timestamp: 'Aug 1, 2025, 10:00 AM',
      agent: 'Support Agent',
      remarks: 'Case Registered'
    },
    { 
      status: 'ACTD', 
      date: '2025-08-01 12:30',
      timestamp: 'Aug 1, 2025, 12:30 PM',
      agent: 'Field Agent',
      remarks: 'Case Activated'
    },
    { 
      status: 'ROC', 
      date: '2025-08-02 09:15',
      timestamp: 'Aug 2, 2025, 09:15 AM',
      agent: 'Service Agent',
      remarks: 'Reached on Call'
    }
  ];

  caseData: any = {};

  filterCasePoolEntries() {
    alert('Search clicked with filters: ' + JSON.stringify(this.filterCasePool));
  }

  searchPoolCases(type: string) {
    alert('Filter by Pool Case Type: ' + type);
  }

  viewRemarks(remarks: string) {
    alert('Remarks: ' + remarks);
  }

  // Updated method to show detailed modal
  navigateToDetailedView(caseItem: any) {
    this.selectedCase = {
      caseId: caseItem.caseId.caseId,
      policyNumber: '--',
      vehicleNumber: 'kl1234',
      sellingDealer: '',
      vehicleType: '2W',
      customerName: 'gdgd',
      customerNumber: '5556443212',
      secondaryPhone: '5665333322',
      caseLocation: 't4hget',
      locationType: 'ROAD',
      status: caseItem.caseId.status || 'REG',
      state: this.caseState,
      odometerReading: '98765345',
      district: this.caseDistrict,
      agentName: 'PAVAN',
      vehicleModel: 'ynuumyuu',
      feedback: '0',
      issue: 'Mechanical Parts Damage Cable',
      caseSource: 'roda subscription',
      description: 'grgtegtegtgttt'
    };

    this.caseData = {
      caseId: caseItem.caseId.caseId,
      vehicleNumber: 'kl1234',
      customerName: 'gdgd',
      rating: 0,
      createdAt: new Date(),
      feedback: '0',
      vehicleType: '2W',
      caseLocation: 't4hget',
      odometerReading: '98765345',
      locationType: 'ROAD',
      district: this.caseDistrict,
      status: caseItem.caseId.status || 'REG',
      agentName: 'PAVAN',
      secondaryPhone: '5665333322',
      state: this.caseState,
      vehicleModel: 'ynuumyuu',
      issue: 'Mechanical Parts Damage Cable',
      caseSource: 'roda subscription',
      description: 'grgtegtegtgttt',
      history: this.statusLogList
    };

    this.showModal = true;
    this.detailPageDialog = true;
  }

  close() {
    this.detailPageDialog = false;
    this.showModal = false;
    this.caseServiceHistory = false;
  }

  closeModal() {
    this.close();
  }

  viewDetails(caseItem: any) {
    this.navigateToDetailedView(caseItem);
  }
}
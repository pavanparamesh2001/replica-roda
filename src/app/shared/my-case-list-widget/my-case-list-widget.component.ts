import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-my-case-list-widget',
  templateUrl: './my-case-list-widget.component.html',
  styleUrls: ['./my-case-list-widget.component.css']
})
export class MyCaseListWidgetComponent implements OnInit {
  @Input() cases: any[] = [];
  poolCasesCount: number = 3;
  // Pagination properties
  paginatedCases: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 1;
  totalItems: number = 0;

  selectedCase: any = null;
  showModal: boolean = false;

  dealerName = 'Some Dealer';
  caseState = 'Kerala';
  caseDistrict = 'Thrissur';
  caseId: string | undefined;

  ngOnInit(): void {
    this.cases = [
      {
        caseId: 'RDA2507170007',
        name: 'qddd',
        phone: '555644321',
        caseSource: 'roda subscription',
        sourceBy: 'PAVAN',
        policyNumber: null,
        status: 'NA',
        createdAt: '17/7/2025, 9:12 AM',
        handler: 'PAVAN',
        feedback: 'NA',
        hasBookmark: true
      },
      {
        caseId: 'RDA2507150006',
        name: 'tet',
        phone: '689654322',
        caseSource: 'RODA SUBSCRIPTION',
        sourceBy: 'PAVAN',
        policyNumber: null,
        status: 'NA',
        createdAt: '15/7/2025, 12:11 PM',
        handler: 'PAVAN',
        feedback: 'NA',
        hasBookmark: true
      },
      {
        caseId: 'RDA2507120005',
        name: 'rrrrrr',
        phone: '655544444',
        caseSource: 'RODA PAID',
        sourceBy: 'PAVAN',
        policyNumber: null,
        status: 'NA',
        createdAt: '12/7/2025, 4:45 PM',
        handler: 'PAVAN',
        feedback: 'NA',
        hasBookmark: true
      },
      {
        caseId: 'RDA2507122086',
        name: 'KK ABDULLA',
        phone: '940040827',
        caseSource: 'RODA EXPIRED SUBSCRIPTION',
        sourceBy: 'Meenakshi',
        policyNumber: '230926339',
        status: 'NA',
        createdAt: '12/7/2025, 11:27 AM',
        handler: 'Meenakshi',
        feedback: 'NA',
        hasBookmark: true
      },
      {
        caseId: 'RDA2507122085',
        name: 'SYED ASADULLA',
        phone: '966331541',
        caseSource: 'RODA SUBSCRIPTION',
        sourceBy: 'Rakshith',
        policyNumber: '231004795',
        status: 'ACTD',
        createdAt: '12/7/2025, 11:02 AM',
        handler: 'Alex',
        feedback: 'NA',
        hasBookmark: true
      },
      {
        caseId: 'RDA2507122084',
        name: 'GOVINDASAMY G',
        phone: '900337775',
        caseSource: 'RODA SUBSCRIPTION',
        sourceBy: 'Alex',
        policyNumber: '230978868',
        status: 'ACTD',
        createdAt: '12/7/2025, 11:01 AM',
        handler: 'Alex',
        feedback: 'NA',
        hasBookmark: true
      },
      {
        caseId: 'RDA2507122083',
        name: 'Joshi VelutheriSadanandan',
        phone: '623520945',
        caseSource: 'RODA SUBSCRIPTION',
        sourceBy: 'Alex',
        policyNumber: '231011649',
        status: 'NA',
        createdAt: '12/7/2025, 10:51 AM',
        handler: 'Alex',
        feedback: 'NA',
        hasBookmark: true
      },
      // Add more dummy data to test pagination
      {
        caseId: 'RDA2507122082',
        name: 'Test User 1',
        phone: '123456789',
        caseSource: 'RODA SUBSCRIPTION',
        sourceBy: 'Agent1',
        policyNumber: '123456789',
        status: 'REG',
        createdAt: '11/7/2025, 10:30 AM',
        handler: 'Agent1',
        feedback: 'Good',
        hasBookmark: false
      },
      {
        caseId: 'RDA2507122081',
        name: 'Test User 2',
        phone: '987654321',
        caseSource: 'RODA PAID',
        sourceBy: 'Agent2',
        policyNumber: '987654321',
        status: 'RESOLVED',
        createdAt: '10/7/2025, 9:15 AM',
        handler: 'Agent2',
        feedback: 'Excellent',
        hasBookmark: true
      },
      {
        caseId: 'RDA2507122080',
        name: 'Test User 3',
        phone: '555666777',
        caseSource: 'RODA SUBSCRIPTION',
        sourceBy: 'Agent3',
        policyNumber: '555666777',
        status: 'INPROGRESS',
        createdAt: '9/7/2025, 8:45 AM',
        handler: 'Agent3',
        feedback: 'Average',
        hasBookmark: false
      },
      {
        caseId: 'RDA2507122079',
        name: 'Test User 4',
        phone: '111222333',
        caseSource: 'RODA EXPIRED SUBSCRIPTION',
        sourceBy: 'Agent4',
        policyNumber: '111222333',
        status: 'NA',
        createdAt: '8/7/2025, 7:30 AM',
        handler: 'Agent4',
        feedback: 'NA',
        hasBookmark: true
      }
    ];
    
    this.initializePagination();
  }

  // Initialize pagination
  initializePagination(): void {
    this.totalItems = this.cases.length;
    this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
    this.updatePaginatedCases();
  }

  // Update paginated cases based on current page
  updatePaginatedCases(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedCases = this.cases.slice(startIndex, endIndex);
  }

  // Go to specific page
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePaginatedCases();
    }
  }

  // Handle items per page change
  onItemsPerPageChange(): void {
    this.currentPage = 1;
    this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
    this.updatePaginatedCases();
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'REG': 
        return 'bg-blue-100 text-blue-800';
      case 'ACTD': 
        return 'bg-yellow-100 text-yellow-800';
      case 'INPROGRESS': 
        return 'bg-indigo-100 text-indigo-800';
      case 'RESOLVED': 
        return 'bg-green-100 text-green-800';
      case 'NA':
        return 'bg-red-100 text-red-800';
      default: 
        return 'bg-gray-100 text-gray-800';
    }
  }

  viewDetails(caseItem: any) {
    this.selectedCase = {
      ...caseItem,
      vehicleType: '2W',
      caseLocation: 't4hget',
      odometerReading: '987654345',
      feedback: '0',
      customerName: 'gdgd',
      customerNumber: '5556443212',
      locationType: 'ROAD',
      district: 'Thrissur',
      status: 'REG',
      agentName: 'PAVAN',
      secondaryPhone: '5665333322',
      state: 'Kerala',
      vehicleModel: 'ynuumyuu',
      issue: 'Mechanical Parts Damage Cable',
      caseSource: 'roda subscription',
      description: 'grgtegtegtgttt',
      caseId: caseItem.caseId,  
      history: [
        {
          status: 'REG',
          timestamp: 'Jul 17, 2025, 9:12:30 AM',
          agent: 'PAVAN',
          remarks: 'Case is registered'
        }
      ]
    };

    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  openDetails(caseItem: any): void {
    console.log('Opening details for:', caseItem);
    // Add your modal or navigation logic here
  }
  // Update pool cases count 
  updatePoolCasesCount(): void {
   
    this.poolCasesCount = this.cases.filter(c => 
      c.status === 'NA' || c.status === 'REG'
    ).length;
  }

  onSearch(event: any): void {
    const { 
      policyNumber, 
      policyMobileNumber,
      caseId,
      vehicleNumber,
      contactNumber,
      selectedSource,
      selectedAgent,
      startDate,
      endDate 
    } = event;
    
    this.cases = this.cases.filter(c =>
      (!policyNumber || c.policyNumber?.toLowerCase().includes(policyNumber.toLowerCase())) &&
      (!policyMobileNumber || c.phone?.includes(policyMobileNumber)) &&
      (!caseId || c.caseId?.toLowerCase().includes(caseId.toLowerCase())) &&
      (!vehicleNumber || c.vehicleNumber?.toLowerCase().includes(vehicleNumber.toLowerCase())) &&
      (!contactNumber || c.contactNumber?.includes(contactNumber)) &&
      (!selectedSource || c.source?.toLowerCase() === selectedSource.toLowerCase()) &&
      (!selectedAgent || c.agent?.toLowerCase() === selectedAgent.toLowerCase()) &&
      (!startDate || new Date(c.createdDate) >= new Date(startDate)) &&
      (!endDate || new Date(c.createdDate) <= new Date(endDate))
    );
    
    // Reset pagination after search
    this.currentPage = 1;
    this.initializePagination();
  }
}
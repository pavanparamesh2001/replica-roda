import { Component } from '@angular/core';

@Component({
  selector: 'app-case-list',
  templateUrl: './case-list.component.html',
  styleUrls: ['./case-list.component.css']
})
export class CaseListComponent {
  caseId = '';
  vehicleNumber = '';
  contactNumber = '';
  policyNumber = '';
  currentPage = 1;
  totalPages = 1;

  // Dummy data for visual table rendering
  allCases = [
    {
      caseId: 'RDA2506260002',
      name: 'rahul',
      contactNumber: '9847140344',
      caseSource: 'roda subscription',
      policyNumber: '--',
      status: 'CLOSED',
      date: '26/6/2025 11:52 AM',
      daysAgo: '13 days ago',
      handledBy: 'PAVAN',
      feedback: 'NA'
    },
    {
      caseId: 'RDA2506260001',
      name: 'ram',
      contactNumber: '9847140344',
      caseSource: 'roda subscription',
      policyNumber: '--',
      status: 'REG',
      date: '26/6/2025 11:45 AM',
      daysAgo: '13 days ago',
      handledBy: 'PAVAN',
      feedback: 'NA'
    }
  ];

  paginatedCases = [...this.allCases];

  filteredCasesByStatus(status: string): any[] {
    return this.allCases.filter(c => c.status === status);
  }

  onSearch(event: any) {
    // Only filter visually, no backend involved
    const { caseId, contactNumber, vehicleNumber, policyNumber, status } = event;

    this.paginatedCases = this.allCases.filter(item =>
      (!caseId || item.caseId.includes(caseId)) &&
      (!contactNumber || item.contactNumber.includes(contactNumber)) &&
     
      (!policyNumber || item.policyNumber.includes(policyNumber)) &&
      (!status || item.status === status)
    );
  }

  onStatusChange(status: string) {
    if (status) {
      this.paginatedCases = this.filteredCasesByStatus(status);
    } else {
      this.paginatedCases = [...this.allCases];
    }
  }

  accessCase(caseItem: any) {
    console.log('Case accessed:', caseItem);
  }


  
}


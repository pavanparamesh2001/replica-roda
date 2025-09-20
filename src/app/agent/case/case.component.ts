// src/app/agent/case/case.component.ts
import { Component, OnInit } from '@angular/core';

interface CaseItem {
  caseId: string;
  name: string;
  phone: string;
  caseSource: string;
  status: string;
  createdAt: string;
  daysAgo: string;
  handledBy: string;
  feedback: string;
  rating: number; // Added rating property for star display
}

interface SearchEvent {
  policyNumber?: string;
  policyMobileNumber?: string;
}

@Component({
  selector: 'app-case',
  templateUrl: './case.component.html',
  styleUrls: ['./case.component.css']
})
export class CaseComponent implements OnInit {
  filteredCases: CaseItem[] = [];
  paginatedCases: CaseItem[] = [];
  selectedCase: CaseItem | null = null;
  selectedTransferType: string = '';
  remarks: string = '';
  poolCasesCount: number = 3;
  // Enhanced pagination properties
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalItems: number = 0;
  totalPages: number = 0;
  maxVisiblePages: number = 5;
  isLoading: boolean = false;

  allCases: CaseItem[] = [
    {
      caseId: 'RDA2507170007',
      name: 'QDDD',
      phone: '555644321',
      caseSource: 'Roda',
      status: 'Pending',
      createdAt: '2025-07-31 09:42',
      daysAgo: 'Today',
      handledBy: 'Agent A',
      feedback: '⭐️⭐️⭐️⭐️⭐️',
      rating: 5
    },
    {
      caseId: 'RDA2507122085',
      name: 'SYED ASADULLA',
      phone: '966331541',
      caseSource: 'Roda',
      status: 'Closed',
      createdAt: '2025-07-30 15:00',
      daysAgo: '1 day ago',
      handledBy: 'Agent B',
      feedback: '⭐️⭐️⭐️',
      rating: 3
    },
    {
      caseId: 'RDA2507122086',
      name: 'John Doe',
      phone: '123456789',
      caseSource: 'Roda',
      status: 'In Progress',
      createdAt: '2025-07-29 10:00',
      daysAgo: '2 days ago',
      handledBy: 'Agent C',
      feedback: '⭐️⭐️⭐️⭐️',
      rating: 4
    },
    {
      caseId: 'RDA2507122087',
      name: 'Jane Smith',
      phone: '987654321',
      caseSource: 'Roda',
      status: 'Pending',
      createdAt: '2025-07-28 14:30',
      daysAgo: '3 days ago',
      handledBy: 'Agent D',
      feedback: '⭐️⭐️⭐️⭐️⭐️',
      rating: 5
    },
    {
      caseId: 'RDA2507122088',
      name: 'Alice Johnson',
      phone: '111222333',
      caseSource: 'Roda',
      status: 'Closed',
      createdAt: '2025-07-27 11:15',
      daysAgo: '4 days ago',
      handledBy: 'Agent E',
      feedback: '⭐️⭐️⭐️⭐️',
      rating: 4
    },
    {
      caseId: 'RDA2507122089',
      name: 'Bob Wilson',
      phone: '444555666',
      caseSource: 'Roda',
      status: 'In Progress',
      createdAt: '2025-07-26 16:45',
      daysAgo: '5 days ago',
      handledBy: 'Agent F',
      feedback: '⭐️⭐️⭐️',
      rating: 3
    },
    {
      caseId: 'RDA2507122090',
      name: 'Carol Davis',
      phone: '777888999',
      caseSource: 'Roda',
      status: 'Pending',
      createdAt: '2025-07-25 13:20',
      daysAgo: '6 days ago',
      handledBy: 'Agent G',
      feedback: '⭐️⭐️⭐️⭐️⭐️',
      rating: 5
    },
    {
      caseId: 'RDA2507122091',
      name: 'David Brown',
      phone: '000111222',
      caseSource: 'Roda',
      status: 'Closed',
      createdAt: '2025-07-24 09:30',
      daysAgo: '7 days ago',
      handledBy: 'Agent H',
      feedback: '⭐️⭐️⭐️⭐️',
      rating: 4
    },
    {
      caseId: 'RDA2507122092',
      name: 'Eva Martinez',
      phone: '333444555',
      caseSource: 'Roda',
      status: 'In Progress',
      createdAt: '2025-07-23 14:10',
      daysAgo: '8 days ago',
      handledBy: 'Agent I',
      feedback: '⭐️⭐️⭐️',
      rating: 3
    },
    {
      caseId: 'RDA2507122093',
      name: 'Frank Garcia',
      phone: '666777888',
      caseSource: 'Roda',
      status: 'Pending',
      createdAt: '2025-07-22 10:55',
      daysAgo: '9 days ago',
      handledBy: 'Agent J',
      feedback: '⭐️⭐️⭐️⭐️⭐️',
      rating: 5
    },
    {
      caseId: 'RDA2507122094',
      name: 'Grace Lee',
      phone: '999000111',
      caseSource: 'Roda',
      status: 'Closed',
      createdAt: '2025-07-21 15:25',
      daysAgo: '10 days ago',
      handledBy: 'Agent K',
      feedback: '⭐️⭐️⭐️⭐️',
      rating: 4
    },
    {
      caseId: 'RDA2507122095',
      name: 'Henry Taylor',
      phone: '222333444',
      caseSource: 'Roda',
      status: 'In Progress',
      createdAt: '2025-07-20 12:40',
      daysAgo: '11 days ago',
      handledBy: 'Agent L',
      feedback: '⭐️⭐️⭐️',
      rating: 3
    },
    {
      caseId: 'RDA2507122096',
      name: 'Isabella White',
      phone: '555666777',
      caseSource: 'Roda',
      status: 'Pending',
      createdAt: '2025-07-19 08:15',
      daysAgo: '12 days ago',
      handledBy: 'Agent M',
      feedback: '⭐️⭐️⭐️⭐️⭐️',
      rating: 5
    },
    {
      caseId: 'RDA2507122097',
      name: 'Michael Johnson',
      phone: '111333555',
      caseSource: 'Roda',
      status: 'Closed',
      createdAt: '2025-07-18 10:20',
      daysAgo: '13 days ago',
      handledBy: 'Agent N',
      feedback: '⭐️⭐️⭐️⭐️',
      rating: 4
    },
    {
      caseId: 'RDA2507122098',
      name: 'Sarah Connor',
      phone: '222444666',
      caseSource: 'Roda',
      status: 'Pending',
      createdAt: '2025-07-17 14:45',
      daysAgo: '14 days ago',
      handledBy: 'Agent O',
      feedback: '⭐️⭐️⭐️',
      rating: 3
    },
    {
      caseId: 'RDA2507122099',
      name: 'Robert Smith',
      phone: '777999111',
      caseSource: 'Roda',
      status: 'In Progress',
      createdAt: '2025-07-16 09:10',
      daysAgo: '15 days ago',
      handledBy: 'Agent P',
      feedback: '⭐️⭐️⭐️⭐️⭐️',
      rating: 5
    }
  ];

  ngOnInit(): void {
    this.initializeComponent();
  }

  private initializeComponent(): void {
    this.filteredCases = [...this.allCases];
    this.updatePagination();
  }

  onSearch(event: SearchEvent): void {
    this.isLoading = true;
    
    // Simulate API delay
    setTimeout(() => {
      const { policyNumber, policyMobileNumber } = event;
      this.filteredCases = this.allCases.filter(c =>
        (!policyNumber || c.caseId?.toLowerCase().includes(policyNumber.toLowerCase())) &&
        (!policyMobileNumber || c.phone?.includes(policyMobileNumber))
      );
      this.currentPage = 1; // Reset to first page after search
      this.updatePagination();
      this.isLoading = false;
    }, 300);
  }

  onRefresh(): void {
    this.isLoading = true;
    
    // Simulate API delay
    setTimeout(() => {
      // Reset all form fields and show all cases
      this.filteredCases = [...this.allCases];
      this.currentPage = 1; // Reset to first page
      // Clear input fields by resetting the form
      const inputs = document.querySelectorAll('input[type="text"]') as NodeListOf<HTMLInputElement>;
      inputs.forEach(input => input.value = '');
      this.updatePagination();
      this.isLoading = false;
    }, 300);
  }

  // Enhanced pagination methods
  private updatePagination(): void {
    this.totalItems = this.filteredCases.length;
    this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
    
    // Ensure current page is within valid range
    if (this.totalPages > 0) {
      this.currentPage = Math.min(this.currentPage, Math.max(1, this.totalPages));
    } else {
      this.currentPage = 1;
    }
    
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedCases = this.filteredCases.slice(startIndex, endIndex);
  }

  onPageChange(page: number): void {
    if (page !== this.currentPage && page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
      
      // Scroll to top of table for better UX
      this.scrollToTable();
    }
  }

  // Fixed method to handle event parameter correctly
  onItemsPerPageChange(event: any): void {
    const newItemsPerPage = +(event.target.value);
    if (newItemsPerPage !== this.itemsPerPage && newItemsPerPage > 0) {
      this.itemsPerPage = newItemsPerPage;
      this.currentPage = 1; // Reset to first page when changing items per page
      this.updatePagination();
      
      // Scroll to top of table
      this.scrollToTable();
    }
  }

  // Added missing navigation methods for pagination buttons
  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
      this.scrollToTable();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
      this.scrollToTable();
    }
  }

  private scrollToTable(): void {
    // Smooth scroll to table top
    const tableElement = document.querySelector('.case-table-container') || 
                        document.querySelector('.bg-white.p-6.rounded-lg.shadow-md');
    if (tableElement) {
      tableElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Pagination helper methods
  getVisiblePages(): number[] {
    const pages: number[] = [];
    const half = Math.floor(this.maxVisiblePages / 2);
    
    let start = Math.max(1, this.currentPage - half);
    let end = Math.min(this.totalPages, start + this.maxVisiblePages - 1);
    
    if (end - start + 1 < this.maxVisiblePages) {
      start = Math.max(1, end - this.maxVisiblePages + 1);
    }
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    
    return pages;
  }

  getPageButtonClass(page: number): string {
    const baseClass = 'px-3 py-2 text-sm border rounded-md transition-all focus:outline-none focus:ring-2 focus:ring-blue-500';
    
    if (page === this.currentPage) {
      return `${baseClass} bg-blue-600 text-white border-blue-600 hover:bg-blue-700`;
    } else {
      return `${baseClass} bg-white text-gray-700 border-gray-300 hover:bg-gray-50`;
    }
  }

  showStartEllipsis(): boolean {
    const visiblePages = this.getVisiblePages();
    return visiblePages.length > 0 && visiblePages[0] > 1;
  }

  showEndEllipsis(): boolean {
    const visiblePages = this.getVisiblePages();
    return visiblePages.length > 0 && visiblePages[visiblePages.length - 1] < this.totalPages;
  }

  getStartItem(): number {
    if (this.totalItems === 0) return 0;
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  getEndItem(): number {
    if (this.totalItems === 0) return 0;
    return Math.min(this.currentPage * this.itemsPerPage, this.totalItems);
  }

  // Enhanced status badge method with better styling
  getStatusBadge(status: string): string {
    const statusClasses = {
      'Pending': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      'Closed': 'bg-green-100 text-green-800 border border-green-200',
      'In Progress': 'bg-blue-100 text-blue-800 border border-blue-200',
      'On Hold': 'bg-orange-100 text-orange-800 border border-orange-200',
      'Rejected': 'bg-red-100 text-red-800 border border-red-200'
    };
    return statusClasses[status as keyof typeof statusClasses] || 'bg-gray-100 text-gray-800 border border-gray-200';
  }

  // Format date for better display in table
  formatDate(dateString: string): string {
    if (!dateString) return '';
    
    try {
      // If the date is already in a readable format, return as is
      if (dateString.includes('-') && dateString.includes(':')) {
        const [datePart, timePart] = dateString.split(' ');
        const [year, month, day] = datePart.split('-');
        const [hour, minute] = timePart.split(':');
        return `${day}/${month}/${year} ${hour}:${minute}`;
      }
      
      // Try to parse as a date object
      const date = new Date(dateString);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString('en-GB', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        });
      }
      
      return dateString;
    } catch (error) {
      console.warn('Error formatting date:', error);
      return dateString;
    }
  }

  // Track by function for star rating performance
  trackByStar(index: number): number {
    return index;
  }

  // Enhanced copy phone functionality
  copyPhone(phone: string): void {
    if (!phone) {
      this.showNotification('No phone number to copy');
      return;
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(phone).then(() => {
        this.showNotification(`Phone number ${phone} copied to clipboard!`);
      }).catch(() => {
        this.fallbackCopyTextToClipboard(phone);
      });
    } else {
      this.fallbackCopyTextToClipboard(phone);
    }
  }

  private fallbackCopyTextToClipboard(text: string): void {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      const successful = document.execCommand('copy');
      if (successful) {
        this.showNotification(`Phone number ${text} copied!`);
      } else {
        this.showNotification('Failed to copy phone number');
      }
    } catch (err) {
      console.error('Fallback: Unable to copy', err);
      this.showNotification('Failed to copy phone number');
    }
    
    document.body.removeChild(textArea);
  }

  private showNotification(message: string): void {
    // Enhanced notification with better styling and animation
    const notification = document.createElement('div');
    notification.className = `
      fixed top-4 right-4 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg z-50 
      transform translate-x-full transition-all duration-300 ease-in-out
      max-w-sm flex items-center space-x-2
    `;
    
    // Add icon
    notification.innerHTML = `
      <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
      </svg>
      <span class="text-sm font-medium">${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 4 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }, 4000);
  }

  openTransferModal(caseItem: CaseItem): void {
    this.selectedCase = caseItem;
    // Reset form fields when opening modal
    this.selectedTransferType = '';
    this.remarks = '';
  }

  closeModal(): void {
    this.selectedCase = null;
    this.selectedTransferType = '';
    this.remarks = '';
  }

  confirmTransfer(): void {
    if (!this.selectedTransferType) {
      this.showNotification('Please select a transfer type.');
      return;
    }

    if (!this.selectedCase) {
      this.showNotification('No case selected.');
      return;
    }

    // Show success notification
    this.showNotification(
      `Transfer initiated for Case ID: ${this.selectedCase.caseId}`
    );

    // You can add API call here to actually transfer the case
    // this.caseService.transferCase(this.selectedCase.caseId, this.selectedTransferType, this.remarks)

    this.closeModal();
  }

  // Utility methods for better UX
  getPaginationInfo(): string {
    if (this.totalItems === 0) return 'No cases found';
    
    const start = (this.currentPage - 1) * this.itemsPerPage + 1;
    const end = Math.min(this.currentPage * this.itemsPerPage, this.totalItems);
    return `Showing ${start} to ${end} of ${this.totalItems} cases`;
  }

  // Track by function for better performance
  trackByCase(index: number, caseItem: CaseItem): string {
    return caseItem.caseId;
  }

  // Additional utility methods for the table
  getTotalCases(): number {
    return this.allCases.length;
  }

  getFilteredCasesCount(): number {
    return this.filteredCases.length;
  }

  hasNextPage(): boolean {
    return this.currentPage < this.totalPages;
  }

  hasPreviousPage(): boolean {
    return this.currentPage > 1;
  }

  // Method to handle status changes (if needed)
  onStatusChange(caseItem: CaseItem, newStatus: string): void {
    const caseIndex = this.allCases.findIndex(c => c.caseId === caseItem.caseId);
    if (caseIndex !== -1) {
      this.allCases[caseIndex].status = newStatus;
      this.filteredCases = [...this.allCases];
      this.updatePagination();
      this.showNotification(`Case ${caseItem.caseId} status updated to ${newStatus}`);
    }
  }

  // Method to export cases (placeholder)
  exportCases(): void {
    // Implement export functionality here
    this.showNotification('Export functionality will be implemented');
  }
}
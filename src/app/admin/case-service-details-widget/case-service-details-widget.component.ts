import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';

@Component({
  selector: 'app-case-service-details-widget',
  templateUrl: './case-service-details-widget.component.html',
  styleUrls: ['./case-service-details-widget.component.css']
})
export class CaseServiceDetailsWidgetComponent implements OnInit {

  // ====== Inputs from parent ======
  @Input() recordIndex!: number;
  @Input() toggleVerificationDetails!: boolean;
  @Input() caseServiceData: any;

  // ====== Outputs to parent ======
  @Output() reestimateData = new EventEmitter<any>();
  @Output() close = new EventEmitter<void>();
  @Output() verifyCase = new EventEmitter<any>();

  constructor() {}

  ngOnInit(): void {
    console.log('Case Service Details Widget Loaded');
    console.log('recordIndex:', this.recordIndex);
    console.log('toggleVerificationDetails:', this.toggleVerificationDetails);
    console.log('caseServiceData:', this.caseServiceData);
  }

  // Handle re-estimate button click
  onReestimate(): void {
    console.log('Re-estimate button clicked');
    this.reestimateData.emit(this.caseServiceData);
  }

  // Handle close button click
  onClose(): void {
    console.log('Close button clicked');
    this.close.emit();
  }

  // Handle verify button click
  onVerify(): void {
    console.log('Verify button clicked');
    this.verifyCase.emit(this.caseServiceData);
  }

  // Utility method to format currency
  formatCurrency(amount: number): string {
    return `₹ ${amount?.toLocaleString('en-IN') || '0'}`;
  }

  // Utility method to get formatted date
  getFormattedDate(): string {
    if (this.caseServiceData?.createdAt) {
      return new Date(this.caseServiceData.createdAt).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
    return 'N/A';
  }

  // Method to calculate total amount with GST
  getTotalWithGST(): number {
    const baseAmount = (this.caseServiceData?.rodaEstimate || 0) + (this.caseServiceData?.additionalAmount || 0);
    const gstRate = this.caseServiceData?.gst || 0;
    const gstAmount = (baseAmount * gstRate) / 100;
    return baseAmount + gstAmount;
  }
}
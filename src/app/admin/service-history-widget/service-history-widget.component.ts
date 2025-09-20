import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-service-history-widget',
  templateUrl: './service-history-widget.component.html',
  styleUrls: ['./service-history-widget.component.css'],
})
export class ServiceHistoryWidgetComponent implements OnInit {
  @Input() caseService: any[] = [];
  @Input() statusSeriveLogList: any[] = [];
  @Input() caseServiceHistory: boolean = false;
  @Input() caseData: any;

  serviceId: any;

  ngOnInit(): void {
    console.log('caseService (dummy only):', this.caseService);
  }

  // 🔥 Removed backend call, just simulating state toggle
  serviceHistory(service: any): void {
    this.serviceId = service._id;
    this.caseServiceHistory = true;

    // Dummy log (no API)
    console.log('Selected service ID:', this.serviceId);
  }

  // Keeps dummy remarks logic for UI display
  serviceStatusRemarks(data: any): string {
    if (data.status === 'ASSIGNED') return data.referenceId?.serviceRemarks || '';
    if (data.status === 'ARRIVED') return data.referenceId?.arrivedAtRemarks || '';
    if (data.status === 'RESOLVED') return data.referenceId?.resolvedAtRemarks || '';
    if (data.status === 'PAYMENTREADY') return data.referenceId?.paymentReadyRemarks || '';
    if (data.status === 'PAYMENTREESTIMATE') return data.referenceId?.paymentReestimateRemarks || '';
    if (data.status === 'PAYMENTDONE') return data.referenceId?.paymentDoneRemarks || '';
    if (data.status === 'PAYMENTVERIFIED') return data.referenceId?.paymentVerificationRemarks || '';
    return '';
  }
}


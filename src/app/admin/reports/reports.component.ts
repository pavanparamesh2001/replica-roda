
import { Component } from '@angular/core';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html'
})
export class ReportsComponent {
  startDate: string | null = null;
  endDate: string | null = null;
  reportType: string | null = null;

  onDownload() {
    console.log('Download clicked:', this.startDate, this.endDate, this.reportType);
    alert('Download action triggered');
  }

  onRefresh() {
    this.startDate = null;
    this.endDate = null;
    this.reportType = null;
    alert('Fields cleared');
  }
}

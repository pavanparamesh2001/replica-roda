import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-accounts-analytics',
  templateUrl: './accounts-analytics.component.html',
  styleUrls: ['./accounts-analytics.component.css']
})
export class AccountsAnalyticsComponent implements OnInit {
  selectedYear: string = '2025';
  
  years: string[] = ['2023', '2024', '2025', '2026'];
  
  // Sample data for the dashboard
  dashboardStats = {
    totalLinear: '1,08,01,712.28',
    totalNonLinear: '29,69,495.08',
    averageLinear: '1351.06',
    averageNonLinear: '221.84'
  };

  // Sample chart data
  chartData = [
    { month: 'Jan', linear: 220000, nonlinear: 450000 },
    { month: 'Feb', linear: 185000, nonlinear: 440000 },
    { month: 'Mar', linear: 175000, nonlinear: 415000 },
    { month: 'Apr', linear: 200000, nonlinear: 445000 },
    { month: 'May', linear: 210000, nonlinear: 520000 },
    { month: 'Jun', linear: 165000, nonlinear: 680000 },
    { month: 'Jul', linear: 0, nonlinear: 225000 }
  ];

  // Chart animation state
  animateChart: boolean = false;

  constructor() { }

  ngOnInit(): void {
    // Trigger chart animation after component loads
    setTimeout(() => {
      this.animateChart = true;
    }, 500);
  }

  onYearChange(): void {
    // Handle year change logic here
    console.log('Selected year:', this.selectedYear);
    // Reset and re-trigger animation
    this.animateChart = false;
    setTimeout(() => {
      this.animateChart = true;
    }, 100);
  }

  // Get maximum value for chart scaling
  getMaxValue(): number {
    const allValues = this.chartData.flatMap(data => [data.linear, data.nonlinear]);
    return Math.max(...allValues);
  }

  // Format number with commas
  formatNumber(num: number): string {
    return num.toLocaleString('en-IN');
  }
}

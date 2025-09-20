import { Component, OnInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-main-dashboard',
  templateUrl: './main-dashboard.component.html',
  styleUrls: ['./main-dashboard.component.css']
})
export class MainDashboardComponent implements OnInit {

  totalCases = 20074;
  totalServices = 21381;
  feedbackRating = 4.55;
  feedbackPercent = 1.34;

  constructor() {}

  ngOnInit(): void {
    this.renderIncidentsChart();
    this.renderServicesChart();
  }

  renderIncidentsChart() {
    new Chart('incidentsChart', {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
          label: 'Incidents',
          data: [1100, 950, 1000, 1200, 1150, 1250, 900, 980, 1300, 1200, 1100, 1050],
          backgroundColor: [
            '#ef4444', '#f97316', '#facc15', '#3b82f6', '#22c55e', '#ef4444',
            '#a855f7', '#6b7280', '#06b6d4', '#f43f5e', '#fbbf24', '#9ca3af'
          ]
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } }
      }
    });
  }

  renderServicesChart() {
    new Chart('servicesChart', {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
          label: 'Services',
          data: [1200, 1000, 1100, 1300, 1250, 1400, 950, 1000, 1350, 1250, 1150, 1100],
          backgroundColor: [
            '#ef4444', '#f97316', '#facc15', '#3b82f6', '#22c55e', '#ef4444',
            '#a855f7', '#6b7280', '#06b6d4', '#f43f5e', '#fbbf24', '#9ca3af'
          ]
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } }
      }
    });
  }
}


import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-teamleader-landing',
  templateUrl: './teamleader-landing.component.html',
  styleUrls: ['./teamleader-landing.component.css']
})
export class TeamleaderLandingComponent implements OnInit {

  currentDate = new Date();

  // Sample data for dashboard cards
  dashboardStats = {
    totalCases: 145,
    activeCases: 89,
    cancelledCases: 12,
    assignedToday: 23,
    pendingAssignment: 34,
    completedToday: 8
  };

  // Sample recent activities
  recentActivities = [
    {
      type: 'assignment',
      message: 'Assigned case #12345 to Agent Smith',
      time: '2 hours ago',
      icon: 'fas fa-user-plus',
      color: 'text-green-500'
    },
    {
      type: 'cancellation',
      message: 'Case #11234 cancelled due to client request',
      time: '4 hours ago',
      icon: 'fas fa-times-circle',
      color: 'text-red-500'
    },
    {
      type: 'completion',
      message: 'Case #10987 completed by Agent Johnson',
      time: '6 hours ago',
      icon: 'fas fa-check-circle',
      color: 'text-blue-500'
    }
  ];

  constructor() { }

  ngOnInit(): void {
    // Initialize component logic here
  }

  // Additional methods for component functionality
  onAssignCase(): void {
    // Handle case assignment logic
  }

  onViewCaseDetails(caseId: string): void {
    // Handle view case details logic
  }

  onRefreshDashboard(): void {
    // Handle dashboard refresh logic
  }
}
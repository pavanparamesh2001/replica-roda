import { Component } from '@angular/core';

@Component({
  selector: 'app-caselisting',
  templateUrl: './caselisting.component.html',
  styleUrls: ['./caselisting.component.css']
})
export class CaselistingComponent {
  services = [
    {
      id: 1,
      name: 'Insurance Claim Processing',
      description: 'Handles end-to-end claim flow for policyholders.',
      status: 'Active',
    },
    {
      id: 2,
      name: 'Loan Eligibility Checker',
      description: 'Pre-qualifies customers for financial products.',
      status: 'Pending',
    },
    {
      id: 3,
      name: 'Policy Renewal Manager',
      description: 'Automates renewal alerts and workflows.',
      status: 'Inactive',
    },
  ];

  cases = [
    {
      id: 'RDA2507170007',
      name: 'gdgd',
      phone: '5556443212',
      source: 'roda subscription',
      handler: 'PAVAN',
      policyNumber: '- -',
      status: '',
      createdAt: '17/7/2025, 9:12 AM',
      handledBy: 'PAVAN',
      feedback: 'NA'
    },
    {
      id: 'RDA2507150006',
      name: 'tet',
      phone: '6896543221',
      source: 'RODA SUBSCRIPTION',
      handler: 'PAVAN',
      policyNumber: '- -',
      status: '',
      createdAt: '15/7/2025, 12:11 PM',
      handledBy: 'PAVAN',
      feedback: 'NA'
    },
    {
      id: 'RDA2507123084',
      name: 'GOVINDASAMY G',
      phone: '9003377753',
      source: 'RODA SUBSCRIPTION',
      handler: 'Alex',
      policyNumber: '230978868',
      status: 'ACTD',
      createdAt: '12/7/2025, 11:01 AM',
      handledBy: 'Alex',
      feedback: 'NA'
    },
    // Add more if needed
  ];
}

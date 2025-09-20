import { Component } from '@angular/core';

@Component({
  selector: 'app-case-table-widget',
  templateUrl: './case-table-widget.component.html',
  styleUrls: ['./case-table-widget.component.css']
})
export class CaseTableWidgetComponent {
  cases: any[] = [];
  allCases: any[] = [];
  selectedCase: any = null;
  showModal = false;

  constructor() {
    this.loadCases();
  }

  loadCases() {
    this.cases = this.allCases = [
      {
        caseId: 'C123',
        name: 'John Doe',
        phone: '9876543210',
        caseSource: 'APP',
        policyNumber: 'PN001',
        vehicleNumber: 'KL12AB1234',
        status: 'REGISTERED',
        createdAt: '2025-08-01',
        handler: 'Agent Smith',
        customerName: 'John Doe',
        customerNumber: '9876543210',
        secondaryPhone: '9876540000',
        caseLocation: 'Kochi',
        locationType: 'Urban',
        state: 'Kerala',
        district: 'Ernakulam',
        agentName: 'Agent Smith',
        vehicleModel: 'Model X',
        issue: 'Engine Trouble',
        description: 'Reported engine overheating during drive',
        odometerReading: '45230',
        history: [
          {
            status: 'REGISTERED',
            timestamp: '2025-08-01 09:00 AM',
            agent: 'Agent Smith',
            remarks: 'Case created via app'
          },
          {
            status: 'ACTIVATED',
            timestamp: '2025-08-01 10:00 AM',
            agent: 'Agent Johnson',
            remarks: 'Assigned to technician'
          }
        ]
      },
      {
        caseId: 'C124',
        name: 'Priya Nair',
        phone: '9988776655',
        caseSource: 'CALL',
        policyNumber: 'PN002',
        vehicleNumber: 'MH04XY7890',
        status: 'IN_PROGRESS',
        createdAt: '2025-08-02',
        handler: 'Agent Kapoor',
        customerName: 'Priya Nair',
        customerNumber: '9988776655',
        secondaryPhone: '9988770000',
        caseLocation: 'Mumbai',
        locationType: 'Urban',
        state: 'Maharashtra',
        district: 'Mumbai',
        agentName: 'Agent Kapoor',
        vehicleModel: 'Swift Dzire',
        issue: 'Flat Tyre',
        description: 'Rear tyre punctured on highway',
        odometerReading: '32100',
        history: [
          {
            status: 'REGISTERED',
            timestamp: '2025-08-02 08:30 AM',
            agent: 'Agent Kapoor',
            remarks: 'Customer called from roadside'
          },
          {
            status: 'IN_PROGRESS',
            timestamp: '2025-08-02 09:00 AM',
            agent: 'Technician Ravi',
            remarks: 'Dispatched service vehicle'
          }
        ]
      },
      {
        caseId: 'C125',
        name: 'Ravi Kumar',
        phone: '9123456789',
        caseSource: 'WEB',
        policyNumber: 'PN003',
        vehicleNumber: 'TN22GH3456',
        status: 'COMPLETED',
        createdAt: '2025-07-30',
        handler: 'Agent Ramesh',
        customerName: 'Ravi Kumar',
        customerNumber: '9123456789',
        secondaryPhone: '9123400000',
        caseLocation: 'Chennai',
        locationType: 'Urban',
        state: 'Tamil Nadu',
        district: 'Chennai',
        agentName: 'Agent Ramesh',
        vehicleModel: 'Honda City',
        issue: 'Battery Dead',
        description: 'Car not starting due to battery failure',
        odometerReading: '58740',
        history: [
          {
            status: 'REGISTERED',
            timestamp: '2025-07-30 07:45 AM',
            agent: 'Agent Ramesh',
            remarks: 'Web form submitted'
          },
          {
            status: 'IN_PROGRESS',
            timestamp: '2025-07-30 08:30 AM',
            agent: 'Technician Bala',
            remarks: 'Battery checked and replaced'
          },
          {
            status: 'COMPLETED',
            timestamp: '2025-07-30 09:15 AM',
            agent: 'Technician Bala',
            remarks: 'Issue resolved successfully'
          }
        ]
      },
      {
        caseId: 'C126',
        name: 'Anjali Sharma',
        phone: '9001234567',
        caseSource: 'APP',
        policyNumber: 'PN004',
        vehicleNumber: 'DL8CAF9876',
        status: 'CANCELLED',
        createdAt: '2025-08-03',
        handler: 'Agent Verma',
        customerName: 'Anjali Sharma',
        customerNumber: '9001234567',
        secondaryPhone: '9001200000',
        caseLocation: 'Delhi',
        locationType: 'Urban',
        state: 'Delhi',
        district: 'Central',
        agentName: 'Agent Verma',
        vehicleModel: 'Hyundai i20',
        issue: 'Accident',
        description: 'Minor collision, bumper damage',
        odometerReading: '17300',
        history: [
          {
            status: 'REGISTERED',
            timestamp: '2025-08-03 06:00 PM',
            agent: 'Agent Verma',
            remarks: 'Accident reported via app'
          },
          {
            status: 'CANCELLED',
            timestamp: '2025-08-03 06:30 PM',
            agent: 'Agent Verma',
            remarks: 'Customer cancelled service request'
          }
        ]
      }
    ];
  }

  getStatusClass(status: string): string {
    const statusMap: { [key: string]: string } = {
      REGISTERED: 'bg-blue-200 text-blue-900',
      ACTIVATED: 'bg-yellow-300 text-yellow-900',
      IN_PROGRESS: 'bg-blue-900 text-white',
      RESOLVED: 'bg-green-500 text-white',
      COMPLETED: 'bg-green-800 text-white',
      CANCELLED: 'bg-red-500 text-white',
      REESTIMATE: 'bg-amber-700 text-white'
    };
    return statusMap[status] || 'bg-gray-300';
  }

  viewDetails(caseItem: any) {
    this.selectedCase = caseItem;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.selectedCase = null;
  }

  onSearch(filters: any): void {
    this.cases = this.allCases.filter(c =>
      (!filters.caseId || c.caseId?.toLowerCase().includes(filters.caseId.toLowerCase())) &&
      (!filters.vehicleNumber || c.vehicleNumber?.toLowerCase().includes(filters.vehicleNumber.toLowerCase())) &&
      (!filters.policyNumber || c.policyNumber?.toLowerCase().includes(filters.policyNumber.toLowerCase())) &&
      (!filters.contactNumber || c.phone?.includes(filters.contactNumber)) &&
      (!filters.caseSource || c.caseSource?.toLowerCase().includes(filters.caseSource.toLowerCase())) &&
      (!filters.agent || c.handler?.toLowerCase().includes(filters.agent.toLowerCase())) &&
      (!filters.status || c.status === filters.status) &&
      (!filters.startDate || new Date(c.createdAt) >= new Date(filters.startDate)) &&
      (!filters.endDate || new Date(c.createdAt) <= new Date(filters.endDate))
    );
  }
}
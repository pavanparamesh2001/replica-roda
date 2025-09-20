import { Component } from '@angular/core';

@Component({
  selector: 'app-case-dashboard',
  templateUrl: './case-dashboard.component.html',
  styleUrls: ['./case-dashboard.component.css']
})
export class CaseDashboardComponent {
  caseData = {
    customerName: 'Ram',
    status: 'REG',
    createdAt: new Date('2025-07-15'),
    agentHandled: { name: 'PAVAN' },
    createdBy: { name: 'PAVAN' },
    caseId: 'RDA2507150006',
    _id: 'some-case-id',
    incidentDetails: 'dasc'  // ✅ Added this line to match your existing data
  };

  showAddServiceModal: boolean = false;

  openCaseCancelPopup(arg0: string, arg1: any, arg2: any) {
    throw new Error('Method not implemented.');
  }

  caseDetails = [
    { label: 'Customer Name', value: 'tet' },
    { label: 'Policy Number', value: '--' },
    { label: 'Vehicle Number', value: 'fasfaad' },
    { label: 'Location', value: 'erf' },
    { label: 'Location Type', value: 'HOME' },
    { label: 'Vehicle Type', value: '3W' },
    { label: 'Vehicle Model', value: 'x' },
    { label: 'Primary Phone', value: '6896543221' },
    { label: 'Secondary Phone', value: '6896543221' },
    { label: 'Issue', value: 'Mechanical Break' },
    { label: 'Case Source', value: 'RODA SUBSCRIPTION' }
  ];

  incidentDescription: string = 'dasc';
  selectedTab: 'feed' | 'callLog' | 'statusLog' = 'feed';
  comment: string = '';
  manualContactCount: number = 0;
  isCaseLocationUpdated: boolean = false;

  // ✅ Modal control property (already present)
  showIncidentModal = false;

  // ✅ Communication panel control (already present)
  showCommunicationPanel: boolean = false;

  // ✅ Communication Feed Properties
  newMessage: string = '';
  communicationFeed: Array<{
    content: string;
    sender: string;
    timestamp: Date;
    type: 'sent' | 'received' | 'system';
  }> = [
    
  ];

  // ✅ Call Log Properties
  callLogs: Array<{
    number: string;
    type: 'incoming' | 'outgoing' | 'missed';
    duration: string;
    timestamp: Date;
    notes?: string;
  }> = [
   
  ];

  // ✅ Status Log Properties
  statusLogs: Array<{
    fromStatus: string;
    toStatus: string;
    changedBy: string;
    timestamp: Date;
    reason?: string;
  }> = [
   
  ];

  manualContact() {
    if (this.manualContactCount < 5) {
      this.manualContactCount++;
      console.log('Manual contact registered');
      
      // Add to communication feed
      this.communicationFeed.push({
        content: `Manual contact attempt #${this.manualContactCount}`,
        sender: 'System',
        timestamp: new Date(),
        type: 'system'
      });
    }
  }

  // ✅ Enhanced saveComment method
  saveComment() {
    if (this.comment.trim()) {
      // Add to communication feed
      this.communicationFeed.push({
        content: this.comment,
        sender: 'Agent',
        timestamp: new Date(),
        type: 'sent'
      });
      
      console.log('Saved Comment:', this.comment);
      this.comment = ''; // clear after save
    } else {
      console.warn('Comment is empty, nothing to save.');
    }
  }

  // ✅ New method for sending messages
  sendMessage() {
    if (this.newMessage?.trim()) {
      this.communicationFeed.push({
        content: this.newMessage.trim(),
        sender: 'Agent',
        timestamp: new Date(),
        type: 'sent'
      });
      this.newMessage = '';
      
      // Auto-scroll to bottom after sending message
      setTimeout(() => {
        const feedContainer = document.querySelector('.feed-messages');
        if (feedContainer) {
          feedContainer.scrollTop = feedContainer.scrollHeight;
        }
      }, 100);
    }
  }

  // ✅ Method to add call log entry
  addCallLog(number: string, type: 'incoming' | 'outgoing' | 'missed', duration: string, notes?: string) {
    this.callLogs.unshift({
      number,
      type,
      duration,
      timestamp: new Date(),
      notes
    });

    // Add to communication feed
    this.communicationFeed.push({
      content: `${type.charAt(0).toUpperCase() + type.slice(1)} call ${type === 'missed' ? 'attempted' : 'completed'} - ${duration}`,
      sender: 'System',
      timestamp: new Date(),
      type: 'system'
    });
  }

  // ✅ Method to add status log entry
  addStatusLog(fromStatus: string, toStatus: string, reason?: string) {
    this.statusLogs.unshift({
      fromStatus,
      toStatus,
      changedBy: this.caseData.agentHandled.name,
      timestamp: new Date(),
      reason
    });

    // Update case status
    this.caseData.status = toStatus;

    // Add to communication feed
    this.communicationFeed.push({
      content: `Status changed from ${fromStatus} to ${toStatus}${reason ? ': ' + reason : ''}`,
      sender: 'System',
      timestamp: new Date(),
      type: 'system'
    });
  }

  // ✅ Method to simulate receiving a message
  receiveMessage(content: string, sender: string = 'Customer') {
    this.communicationFeed.push({
      content,
      sender,
      timestamp: new Date(),
      type: 'received'
    });
  }

  serviceList = [
    {
      id: 'S25F260001',
      subtext: 'ROS',
      status: 'ASSIGNED',
      vendorName: 'parali - DUMMY VENDOR',
      vendorCode: '123455',
      vendorContact: '9847140344',
      eta: '26/6/2025, 12:55 PM'
    }
  ];

  newService = {
    issue: 'Mechanical Parts Damage Cable',
    kms: '',
    serviceType: '',
    vendor: '',
    eta: '',
    preference: '',
    remarks: ''
  };

  vendors = ['Vendor A', 'Vendor B'];
  serviceTypes = ['Towing', 'Battery', 'Repair'];
  kmsOptions = [5, 10, 20, 50];

  addService() {
    console.log('New Service Data:', this.newService);
    this.serviceList.push({
      id: 'S25F260002',
      subtext: 'NEW',
      status: 'ASSIGNED',
      vendorName: this.newService.vendor,
      vendorCode: '000000',
      vendorContact: '9999999999',
      eta: this.newService.eta
    });

    // Add to communication feed
    this.communicationFeed.push({
      content: `New service added: ${this.newService.issue}`,
      sender: 'System',
      timestamp: new Date(),
      type: 'system'
    });

    this.showAddServiceModal = false;
  }

  // ✅ Helper method to get message count by type
  getMessageCount(type: 'sent' | 'received' | 'system'): number {
    return this.communicationFeed.filter(msg => msg.type === type).length;
  }

  // ✅ Helper method to get latest call
  getLatestCall() {
    return this.callLogs.length > 0 ? this.callLogs[0] : null;
  }

  // ✅ Helper method to get current status
  getCurrentStatus() {
    return this.statusLogs.length > 0 ? this.statusLogs[0].toStatus : this.caseData.status;
  }

  // ✅ Communication panel toggle method (already present)
  toggleCommunicationPanel() {
    this.showCommunicationPanel = !this.showCommunicationPanel;
  }
}
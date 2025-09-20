import { Component, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-policy-search-widget',
  templateUrl: './policy-search-widget.component.html',
  styleUrls: ['./policy-search-widget.component.css'],
})
export class PolicySearchWidgetComponent implements OnInit {
  // Existing fields
  policyNumber = '';
  policyRefNo = '';
  policyMobileNumber = '';
  policyAlternativeNumber = '';
  policyChassisNumber = '';
  
  // New fields matching the image
  caseId = '';
  vehicleNumber = '';
  contactNumber = '';
  selectedSource = '';
  selectedAgent = '';
  startDate = '';
  endDate = '';

  @Output() searchEvent = new EventEmitter();

  constructor() {}

  ngOnInit(): void {}

  search() {
    this.searchEvent.emit({
      // Existing fields
      policyNumber: this.policyNumber,
      policyRefNo: this.policyRefNo,
      policyMobileNumber: this.policyMobileNumber,
      policyAlternativeNumber: this.policyAlternativeNumber,
      policyChassisNumber: this.policyChassisNumber,
      // New fields
      caseId: this.caseId,
      vehicleNumber: this.vehicleNumber,
      contactNumber: this.contactNumber,
      selectedSource: this.selectedSource,
      selectedAgent: this.selectedAgent,
      startDate: this.startDate,
      endDate: this.endDate,
    });
  }

  clear() {
    // Existing fields
    this.policyNumber = '';
    this.policyRefNo = '';
    this.policyMobileNumber = '';
    this.policyAlternativeNumber = '';
    this.policyChassisNumber = '';
    // New fields
    this.caseId = '';
    this.vehicleNumber = '';
    this.contactNumber = '';
    this.selectedSource = '';
    this.selectedAgent = '';
    this.startDate = '';
    this.endDate = '';
  }
}

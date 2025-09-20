import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-policy-search-add-case',
  templateUrl: './policy-search-add-case.component.html',
  styleUrls: ['./policy-search-add-case.component.css']
})
export class PolicySearchAddCaseComponent implements OnInit {
 policyNumber = '';
  policyRefNo = '';
  policyMobileNumber = '';
  policyAlternativeNumber = '';
  policyChassisNumber = '';
  clearData = false;


  @Output() searchEvent = new EventEmitter();


  constructor() {}

  ngOnInit(): void {}

  search() {
    this.searchEvent.emit({
      policyNumber: this.policyNumber,
      policyRefNo: this.policyRefNo,
      policyMobileNumber: this.policyMobileNumber,
      policyAlternativeNumber: this.policyAlternativeNumber,
      policyChassisNumber: this.policyChassisNumber,
    });
  }

  clear(){
    window.location.reload();
  }

}

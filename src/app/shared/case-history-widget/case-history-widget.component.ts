import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-case-history-widget',
  templateUrl: './case-history-widget.component.html',
  styleUrls: ['./case-history-widget.component.css']
})
export class CaseHistoryWidgetComponent {
  @Input() caseState: string = '';
  @Input() caseDistrict: string = '';
  @Input() statusLogList: any[] = [];
  @Input() dealerName: string = '';
  @Input() policyData: any = {};
  @Input() caseData: any = {};
  @Input() caseId!: string;
  @Input() history: any;
}






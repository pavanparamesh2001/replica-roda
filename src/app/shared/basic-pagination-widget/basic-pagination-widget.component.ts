// src/app/shared/basic-pagination-widget/basic-pagination-widget.component.ts
import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-basic-pagination-widget',
  templateUrl: './basic-pagination-widget.component.html',
  styleUrls: ['./basic-pagination-widget.component.css']
})
export class BasicPaginationWidgetComponent implements OnChanges {
  ngOnChanges(changes: SimpleChanges): void {
    throw new Error('Method not implemented.');
  }
  
}
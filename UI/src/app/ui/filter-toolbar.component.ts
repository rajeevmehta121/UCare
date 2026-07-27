import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'cp-filter-toolbar',
  imports: [NgFor],
  template: `
    <div class="filter-toolbar">
      <label>
        <span>Search</span>
        <input [value]="query" type="search" aria-label="Gallery search" (input)="queryChange.emit($any($event.target).value)" />
      </label>
      <button *ngFor="let filter of filters" type="button" [class.active]="filter === activeFilter" (click)="filterChange.emit(filter)">
        {{ filter }}
      </button>
    </div>
  `,
})
export class CpFilterToolbarComponent {
  @Input() query = '';
  @Input() filters: string[] = [];
  @Input() activeFilter = '';
  @Output() queryChange = new EventEmitter<string>();
  @Output() filterChange = new EventEmitter<string>();
}

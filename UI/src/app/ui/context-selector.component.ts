import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'cp-context-selector',
  imports: [NgFor],
  template: `
    <div class="context-selector">
      <label>
        <span>Company</span>
        <select [value]="company" (change)="companyChange.emit($any($event.target).value)">
          <option *ngFor="let item of companies" [value]="item">{{ item }}</option>
        </select>
      </label>
      <label>
        <span>Facility</span>
        <select [value]="facility" (change)="facilityChange.emit($any($event.target).value)">
          <option *ngFor="let item of facilities" [value]="item">{{ item }}</option>
        </select>
      </label>
    </div>
  `,
})
export class CpContextSelectorComponent {
  @Input() companies: string[] = [];
  @Input() facilities: string[] = [];
  @Input() company = '';
  @Input() facility = '';
  @Output() companyChange = new EventEmitter<string>();
  @Output() facilityChange = new EventEmitter<string>();
}

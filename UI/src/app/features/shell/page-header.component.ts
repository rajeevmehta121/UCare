import { NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'cp-page-header',
  imports: [NgIf],
  template: `
    <section class="page-header">
      <div>
        <h1>{{ title }}</h1>
        <p>
          {{ tenantName }} · {{ facilityName }}
          <span *ngIf="demoOnly" class="demo">DEMO ONLY - NOT A PRODUCTION ROLE</span>
        </p>
      </div>
      <div class="actions">
        <span class="save-state" [class.warning]="saveWarning">{{ saveState }} · {{ accessAllowed ? 'Action allowed' : 'Permission limited' }}</span>
        <button class="primary" type="button" (click)="primaryActionClick.emit()">{{ primaryAction }}</button>
      </div>
    </section>
  `,
})
export class CpPageHeaderComponent {
  @Input({ required: true }) title = '';
  @Input({ required: true }) tenantName = '';
  @Input({ required: true }) facilityName = '';
  @Input({ required: true }) primaryAction = '';
  @Input({ required: true }) saveState = '';
  @Input() saveWarning = false;
  @Input() accessAllowed = false;
  @Input() demoOnly = false;
  @Output() primaryActionClick = new EventEmitter<void>();
}

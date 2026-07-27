import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'cp-sticky-action-bar',
  imports: [NgFor],
  template: `
    <footer class="sticky-action-bar">
      <button *ngFor="let action of actions" type="button" [class.primary]="action === primary" (click)="actionClick.emit(action)">
        {{ action }}
      </button>
    </footer>
  `,
})
export class CpStickyActionBarComponent {
  @Input() actions: string[] = [];
  @Input() primary = '';
  @Output() actionClick = new EventEmitter<string>();
}

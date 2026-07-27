import { NgFor, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AccessDecision } from '../../domain';

@Component({
  selector: 'cp-workflow-gates',
  imports: [NgFor, NgIf],
  styles: [':host { display: contents; }'],
  template: `
    <article>
      <strong>{{ title }}</strong>
      <ul>
        <li *ngFor="let gate of gates">{{ gate }}</li>
        <li *ngIf="accessText">{{ accessText }}</li>
      </ul>
    </article>
  `,
})
export class WorkflowGatesComponent {
  @Input() title = 'Gates';
  @Input() gates: string[] = [];
  @Input() access?: AccessDecision;

  get accessText(): string {
    if (!this.access) return '';
    return this.access.allowed ? this.access.scope : this.access.denialReason ?? 'Permission denied';
  }
}

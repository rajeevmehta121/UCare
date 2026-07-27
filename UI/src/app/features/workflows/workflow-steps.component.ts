import { NgClass, NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';
import { WorkflowRunStep } from '../../domain';

@Component({
  selector: 'cp-workflow-steps',
  imports: [NgClass, NgFor],
  styles: [':host { display: contents; }'],
  template: `
    <article>
      <strong>Steps</strong>
      <ol>
        <li *ngFor="let step of steps" [ngClass]="step.state">
          <span>{{ step.label }}</span>
          <small>{{ step.owner }} · {{ step.action }} · {{ step.state }}</small>
        </li>
      </ol>
    </article>
  `,
})
export class WorkflowStepsComponent {
  @Input() steps: WorkflowRunStep[] = [];
}

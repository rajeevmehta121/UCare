import { NgClass, NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { WorkflowRun } from '../../domain';

@Component({
  selector: 'cp-workflow-runbook',
  imports: [NgClass, NgFor],
  template: `
    <section class="panel workflow-runbook">
      <div class="toolbar">
        <strong>Workflow Runbook</strong>
        <span>{{ runs.length }} seeded runs · concrete workflow state</span>
      </div>
      <div class="runbook-grid">
        <article *ngFor="let run of runs" class="run-card" [class]="run.status">
          <header>
            <div>
              <strong>{{ run.name }}</strong>
              <span>{{ run.participantName }} · {{ run.workspace }} · {{ run.primaryActor }}</span>
            </div>
            <b>{{ run.status }}</b>
          </header>
          <ol>
            <li *ngFor="let step of run.steps" [ngClass]="step.state">
              <span>{{ step.label }}</span>
              <small>{{ step.owner }} · {{ step.action }}</small>
            </li>
          </ol>
          <div class="artifact-row">
            <span *ngFor="let artifact of run.artifacts">{{ artifact.label }} · {{ artifact.state }}</span>
          </div>
          <dl>
            <div><dt>Validation</dt><dd>{{ run.validationGates.join(' · ') }}</dd></div>
            <div><dt>Security</dt><dd>{{ run.securityGates.join(' · ') }}</dd></div>
            <div><dt>Offline</dt><dd>{{ run.offlineBehavior }}</dd></div>
            <div><dt>AI/Voice</dt><dd>{{ run.aiVoiceBehavior }}</dd></div>
          </dl>
          <footer>
            <button type="button" (click)="openDetail.emit(run.id)">Open Page</button>
            <button type="button" class="primary" (click)="advance.emit(run.id)" [disabled]="run.status === 'blocked' || run.status === 'complete'">Advance</button>
            <button type="button" (click)="resolveBlocker.emit(run.id)" [disabled]="run.status !== 'blocked'">Resolve Blocker</button>
          </footer>
        </article>
      </div>
    </section>
  `,
})
export class CpWorkflowRunbookComponent {
  @Input() runs: WorkflowRun[] = [];
  @Output() openDetail = new EventEmitter<string>();
  @Output() advance = new EventEmitter<string>();
  @Output() resolveBlocker = new EventEmitter<string>();
}

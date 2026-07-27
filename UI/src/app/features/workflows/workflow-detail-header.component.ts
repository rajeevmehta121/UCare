import { Component, Input } from '@angular/core';
import { WorkflowRun } from '../../domain';

@Component({
  selector: 'cp-workflow-detail-header',
  template: `
    <header class="workflow-detail-head">
      <div>
        <h2>{{ run.name }}</h2>
        <p>{{ run.participantName }} · {{ run.primaryActor }}</p>
      </div>
      <b>{{ run.status }}</b>
    </header>
  `,
})
export class WorkflowDetailHeaderComponent {
  @Input({ required: true }) run!: WorkflowRun;
}

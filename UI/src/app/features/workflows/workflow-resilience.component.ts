import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-workflow-resilience',
  styles: [':host { display: contents; }'],
  template: `
    <article>
      <strong>Offline / Sync</strong>
      <p>{{ offlineBehavior }}</p>
    </article>
    <article>
      <strong>AI / Voice</strong>
      <p>{{ aiVoiceBehavior }}</p>
    </article>
  `,
})
export class WorkflowResilienceComponent {
  @Input() offlineBehavior = '';
  @Input() aiVoiceBehavior = '';
}

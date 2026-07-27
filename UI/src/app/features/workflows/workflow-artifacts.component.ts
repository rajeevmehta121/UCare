import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';
import { WorkflowArtifact } from '../../domain';

@Component({
  selector: 'cp-workflow-artifacts',
  imports: [NgFor],
  styles: [':host { display: contents; }'],
  template: `
    <article>
      <strong>Artifacts</strong>
      <div *ngFor="let artifact of artifacts" class="resilience-row">
        <span>{{ artifact.label }}</span>
        <b>{{ artifact.kind }}</b>
        <small>{{ artifact.state }}</small>
      </div>
    </article>
  `,
})
export class WorkflowArtifactsComponent {
  @Input() artifacts: WorkflowArtifact[] = [];
}

import { NgFor, TitleCasePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccessDecision, AuditEvent, DraftEnvelope, FacilityProgram, FailureSimulationState, Persona, WorkflowScenario } from '../../domain';
import { FailureSimulationPanelComponent } from '../resilience/failure-simulation-panel.component';

@Component({
  selector: 'cp-control-panel',
  imports: [FormsModule, NgFor, TitleCasePipe, FailureSimulationPanelComponent],
  template: `
    <aside class="panel side-panel">
      <div class="toolbar">
        <strong>Screen Control Passes</strong>
        <span>{{ access.permissionCode }}</span>
      </div>
      <ul class="check-list">
        <li><strong>UI:</strong> tokenized 13-14px type, compact rows, no decorative cards.</li>
        <li><strong>UX:</strong> one-click drawer, preserved context, direct actions in row.</li>
        <li><strong>Ease:</strong> search, density switch, role-aware workspace list.</li>
        <li><strong>Validation:</strong> {{ scenario.validationFindings[0] }}</li>
        <li><strong>Security:</strong> {{ access.allowed ? access.scope : access.denialReason }}</li>
      </ul>
      <div class="scenario-box">
        <label>
          Workflow
          <select [ngModel]="scenarioId" (ngModelChange)="scenarioChange.emit($event)">
            <option *ngFor="let item of scenarios" [value]="item.id" [disabled]="item.tenantId !== tenantId">{{ item.name }}</option>
          </select>
        </label>
        <ol>
          <li *ngFor="let step of scenario.steps; let i = index" [class.current]="i === scenario.currentStep">{{ step }}</li>
        </ol>
        <p><strong>Mobile:</strong> {{ scenario.mobileMode }} · <strong>Workspace:</strong> {{ scenario.workspace }}</p>
      </div>
      <div class="draft-box">
        <strong>Draft Recovery</strong>
        <p>{{ draftStorageStatus }} · {{ localDraftCount }} local · {{ queuedSyncCount }} queued sync · {{ conflictCount }} conflicts</p>
        <button type="button" (click)="createDraft.emit()">
          <span>Create local recovery draft</span>
          <small>Persists through reload with IndexedDB when available</small>
        </button>
        <button type="button" (click)="createConflict.emit()">
          <span>Simulate draft conflict</span>
          <small>Creates merge review instead of silent overwrite</small>
        </button>
        <button type="button" (click)="resolveConflicts.emit()">
          <span>Resolve conflicts</span>
          <small>Merge review returns drafts to queued sync</small>
        </button>
        <button type="button" (click)="syncDrafts.emit()">
          <span>Sync local drafts</span>
          <small>Replays queued saves when online</small>
        </button>
        <button *ngFor="let draft of drafts" type="button" (click)="open.emit(draft)">
          <span>{{ draft.title }}</span>
          <small>{{ draft.syncStatus }} · {{ draft.missingItems.length ? draft.missingItems.join(', ') : 'No draft blockers' }}</small>
        </button>
      </div>
      <cp-failure-simulation-panel
        [state]="failureSimulation"
        [persona]="persona"
        [activeLabels]="activeFailureLabels"
        (toggleFailure)="toggleFailure.emit($event)"
      />
      <div class="audit-box">
        <strong>Recent Audit</strong>
        <span *ngFor="let event of audit">{{ event.action }} · {{ event.result }} · {{ event.authority }}</span>
      </div>
      <div class="mini-grid">
        <div *ngFor="let program of programs">
          <strong>{{ program.name }}</strong>
          <span>{{ program.edition | titlecase }} · {{ program.capacity }} capacity</span>
        </div>
      </div>
    </aside>
  `,
})
export class CpControlPanelComponent {
  @Input({ required: true }) access!: AccessDecision;
  @Input({ required: true }) scenario!: WorkflowScenario;
  @Input() scenarios: WorkflowScenario[] = [];
  @Input() scenarioId = '';
  @Input() tenantId = '';
  @Input() drafts: DraftEnvelope[] = [];
  @Input() draftStorageStatus = '';
  @Input() localDraftCount = 0;
  @Input() queuedSyncCount = 0;
  @Input() conflictCount = 0;
  @Input() audit: AuditEvent[] = [];
  @Input() programs: FacilityProgram[] = [];
  @Input({ required: true }) failureSimulation!: FailureSimulationState;
  @Input({ required: true }) persona!: Persona;
  @Input() activeFailureLabels: string[] = [];
  @Output() scenarioChange = new EventEmitter<string>();
  @Output() open = new EventEmitter<DraftEnvelope>();
  @Output() createDraft = new EventEmitter<void>();
  @Output() createConflict = new EventEmitter<void>();
  @Output() resolveConflicts = new EventEmitter<void>();
  @Output() syncDrafts = new EventEmitter<void>();
  @Output() toggleFailure = new EventEmitter<keyof FailureSimulationState>();
}

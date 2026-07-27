import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AccessDecision, MorningBrief } from '../../domain';

@Component({
  selector: 'cp-morning-brief-panel',
  imports: [NgClass, NgFor, NgIf],
  template: `
    <section class="panel morning-brief-panel" *ngIf="brief">
      <div class="toolbar">
        <strong>Morning Brief</strong>
        <span>{{ brief.status }} · {{ brief.generatedAt || 'not generated yet' }}</span>
      </div>
      <div class="morning-brief-grid">
        <article>
          <b>Deterministic Facts</b>
          <div *ngFor="let fact of brief.facts" class="brief-row">
            <strong>{{ fact.label }}</strong>
            <span>{{ fact.value }}</span>
            <small>{{ fact.source }}</small>
          </div>
        </article>
        <article>
          <b>Statistical Signals</b>
          <div *ngFor="let signal of brief.signals" class="brief-row">
            <strong>{{ signal.label }}</strong>
            <span [ngClass]="signal.direction">{{ signal.value }}</span>
            <small>{{ signal.evidence }}</small>
          </div>
        </article>
        <article class="ai-recommendations">
          <b>AI Suggestions - Human Disposition Required</b>
          <div *ngFor="let rec of brief.recommendations" class="brief-row recommendation-row">
            <strong>{{ rec.title }}</strong>
            <span>{{ rec.rationale }}</span>
            <small>{{ rec.riskLevel }} · {{ rec.status }}{{ rec.draftWorkItemId ? ' · ' + rec.draftWorkItemId : '' }}</small>
            <div>
              <button type="button" [disabled]="rec.status !== 'suggested'" (click)="accept.emit(rec.id)">Accept as draft task</button>
              <button type="button" [disabled]="rec.status !== 'suggested'" (click)="dismiss.emit(rec.id)">Dismiss</button>
              <button type="button" [disabled]="rec.status !== 'suggested'" (click)="markIncorrect.emit(rec.id)">Mark incorrect</button>
            </div>
          </div>
        </article>
        <article class="brief-actions">
          <b>Development Action</b>
          <button type="button" class="primary" [disabled]="!access.allowed" (click)="generate.emit()">Generate Morning Brief</button>
          <span>{{ access.allowed ? access.permissionCode + ' allowed' : access.denialReason }}</span>
          <small>Facts are deterministic. AI suggestions are visually separate and never submit without human disposition.</small>
        </article>
      </div>
    </section>
  `,
})
export class MorningBriefPanelComponent {
  @Input() brief: MorningBrief | undefined;
  @Input({ required: true }) access!: AccessDecision;
  @Output() generate = new EventEmitter<void>();
  @Output() accept = new EventEmitter<string>();
  @Output() dismiss = new EventEmitter<string>();
  @Output() markIncorrect = new EventEmitter<string>();
}

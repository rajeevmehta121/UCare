import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { AccessDecision, Facility, FacilityProgram, TemplateRecord, TemplateSetupState } from '../../domain';

@Component({
  selector: 'cp-template-setup-panel',
  imports: [NgClass, NgFor, NgIf],
  styles: [`
    :host { display: block; }

    .workflow-shell {
      display: grid;
      grid-template-columns: 280px minmax(0, 1fr) 320px;
      gap: 8px;
      margin-bottom: 8px;
    }

    .workflow-panel {
      min-width: 0;
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #fcfdff 100%);
      box-shadow: 0 6px 18px rgba(15, 23, 42, 0.05);
      overflow: hidden;
    }

    .panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      min-height: 36px;
      padding: 0 10px;
      border-bottom: 1px solid #e7edf4;
      background: linear-gradient(180deg, #fbfcfe 0%, #f6f9fc 100%);
    }

    .panel-header b {
      color: #203247;
      font-size: 13px;
    }

    .panel-header span,
    .panel-header small,
    .subtle,
    .template-item p,
    .template-item small,
    .task-card p,
    .task-card small,
    .detail-list small,
    .detail-list span,
    .question-row span,
    .drawer-note {
      color: #61758a;
      font-size: 11px;
    }

    .panel-body {
      padding: 10px;
      display: grid;
      gap: 8px;
    }

    .search-shell {
      height: 30px;
      border: 1px solid #d7e1ee;
      border-radius: 6px;
      background: linear-gradient(180deg, #ffffff 0%, #f9fbfe 100%);
      padding: 0 8px;
      display: flex;
      align-items: center;
      color: #61758a;
      font-size: 12px;
    }

    .template-list {
      display: grid;
      gap: 6px;
      max-height: 720px;
      overflow: auto;
    }

    .template-item {
      width: 100%;
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #fafcff 100%);
      padding: 9px 10px;
      text-align: left;
      cursor: pointer;
      display: grid;
      gap: 4px;
      transition: border-color .15s ease, background .15s ease, transform .15s ease, box-shadow .15s ease;
    }

    .template-item:hover {
      border-color: #bfd2e7;
      background: #f8fbff;
      transform: translateY(-1px);
      box-shadow: 0 8px 18px rgba(36, 91, 143, 0.08);
    }

    .template-item.active {
      border-color: #9ec2e7;
      background: linear-gradient(180deg, #f7fbff 0%, #eef6ff 100%);
      box-shadow: inset 3px 0 0 #245b8f;
    }

    .template-item strong,
    .task-card strong,
    .detail-list strong {
      color: #203247;
      font-size: 13px;
    }

    .template-badges,
    .inline-metrics,
    .action-row,
    .workflow-steps {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      align-items: center;
    }

    .badge,
    .mini-stat,
    .workflow-step {
      display: inline-flex;
      align-items: center;
      min-height: 22px;
      padding: 0 8px;
      border: 1px solid #d7e1ee;
      border-radius: 999px;
      background: linear-gradient(180deg, #fbfdff 0%, #f4f8fc 100%);
      color: #526477;
      font-size: 10px;
      font-weight: 700;
    }

    .workflow-step.active {
      border-color: #245b8f;
      background: linear-gradient(180deg, #eef5fc 0%, #e5f0fb 100%);
      color: #1c3f60;
    }

    .workflow-step.done {
      border-color: #b7e3d8;
      background: linear-gradient(180deg, #f0fdf8 0%, #e8fbf2 100%);
      color: #16624a;
    }

    .task-card {
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #fafcff 100%);
      padding: 10px;
      display: grid;
      gap: 6px;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
    }

    .task-card h4,
    .drawer-card h4 {
      margin: 0;
      color: #18283a;
      font-size: 15px;
      line-height: 1.2;
    }

    .kicker {
      color: #245b8f;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: .05em;
      text-transform: uppercase;
    }

    .action-row button {
      height: 28px;
      border: 1px solid #d7e1ee;
      border-radius: 6px;
      background: linear-gradient(180deg, #ffffff 0%, #f4f8fc 100%);
      color: #203247;
      padding: 0 10px;
      font: inherit;
      font-size: 11px;
      cursor: pointer;
      transition: border-color .15s ease, background .15s ease, transform .15s ease, box-shadow .15s ease;
    }

    .action-row button:hover:not(:disabled) {
      border-color: #b7c9dc;
      background: linear-gradient(180deg, #ffffff 0%, #eef4fa 100%);
      transform: translateY(-1px);
    }

    .action-row button.primary {
      border-color: #245b8f;
      background: linear-gradient(180deg, #2c6398 0%, #245b8f 100%);
      color: #fff;
      box-shadow: 0 8px 18px rgba(36, 91, 143, 0.18);
    }

    .action-row button:disabled {
      opacity: .55;
      cursor: not-allowed;
    }

    .detail-list {
      display: grid;
      gap: 6px;
    }

    .detail-row {
      display: grid;
      gap: 2px;
      border-bottom: 1px solid #e7edf4;
      padding-bottom: 6px;
    }

    .banner {
      display: grid;
      gap: 3px;
      padding: 8px 10px;
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: linear-gradient(180deg, #fbfdff 0%, #f4f8fc 100%);
    }

    .banner strong {
      color: #203247;
      font-size: 12px;
    }

    .banner span {
      color: #61758a;
      font-size: 11px;
      line-height: 1.35;
    }

    .banner.good {
      border-color: #b7e3d8;
      background: linear-gradient(180deg, #f0fdf8 0%, #e8fbf2 100%);
    }

    .banner.warn {
      border-color: #f2d59a;
      background: linear-gradient(180deg, #fff9eb 0%, #fff4d8 100%);
    }

    .question-grid {
      display: grid;
      gap: 6px;
    }

    .question-row {
      display: grid;
      gap: 4px;
      border-bottom: 1px solid #e7edf4;
      padding-bottom: 6px;
    }

    .question-row input {
      height: 28px;
      border: 1px solid #d7e1ee;
      border-radius: 6px;
      padding: 0 8px;
      font: inherit;
      color: #203247;
      background: linear-gradient(180deg, #ffffff 0%, #f9fbfe 100%);
    }

    .question-row input:focus {
      outline: none;
      border-color: #7ea8cf;
      box-shadow: 0 0 0 3px rgba(36, 91, 143, 0.08);
    }

    .drawer-card,
    .ai-card {
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #fafcff 100%);
      padding: 10px;
      display: grid;
      gap: 6px;
    }

    .ai-card {
      border-color: #d6e4f7;
      background: linear-gradient(180deg, #f9fbff 0%, #eef5fe 100%);
    }

    .ai-card ul {
      margin: 0;
      padding-left: 16px;
      color: #61758a;
      font-size: 11px;
      line-height: 1.45;
    }

    .import-grid {
      display: grid;
      gap: 6px;
    }

    .drawer-steps {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }

    .drawer-step {
      display: inline-flex;
      align-items: center;
      min-height: 22px;
      padding: 0 8px;
      border: 1px solid #d7e1ee;
      border-radius: 999px;
      background: linear-gradient(180deg, #fbfdff 0%, #f4f8fc 100%);
      color: #526477;
      font-size: 10px;
      font-weight: 700;
    }

    .drawer-step.active {
      border-color: #245b8f;
      background: linear-gradient(180deg, #eef5fc 0%, #e5f0fb 100%);
      color: #1c3f60;
    }

    .drawer-step.done {
      border-color: #b7e3d8;
      background: linear-gradient(180deg, #f0fdf8 0%, #e8fbf2 100%);
      color: #16624a;
    }

    .import-field {
      display: grid;
      gap: 3px;
    }

    .import-field label {
      color: #61758a;
      font-size: 11px;
      font-weight: 600;
    }

    .import-value {
      min-height: 28px;
      border: 1px solid #d7e1ee;
      border-radius: 6px;
      background: #fff;
      padding: 5px 8px;
      color: #203247;
      font-size: 12px;
      display: flex;
      align-items: center;
    }

    .finding-list {
      display: grid;
      gap: 6px;
    }

    .finding {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      align-items: center;
      border-bottom: 1px solid #e7edf4;
      padding-bottom: 6px;
    }

    .status-chip {
      display: inline-flex;
      align-items: center;
      min-height: 20px;
      border: 1px solid #d7e1ee;
      border-radius: 999px;
      background: #fbfdff;
      color: #526477;
      padding: 0 7px;
      font-size: 10px;
      font-weight: 700;
    }

    .status-chip.good {
      border-color: #b7e3d8;
      background: linear-gradient(180deg, #f0fdf8 0%, #e8fbf2 100%);
      color: #16624a;
    }

    .status-chip.warn {
      border-color: #f2d59a;
      background: linear-gradient(180deg, #fff9eb 0%, #fff4d8 100%);
      color: #8a5a00;
    }

    .status-chip.danger {
      border-color: #f4c7c3;
      background: linear-gradient(180deg, #fff5f4 0%, #ffeceb 100%);
      color: #b42318;
    }

    .micro-list {
      display: grid;
      gap: 4px;
    }

    .micro-list div {
      display: grid;
      gap: 2px;
      border-bottom: 1px solid #e7edf4;
      padding-bottom: 5px;
    }

    .micro-list div:last-child {
      border-bottom: 0;
      padding-bottom: 0;
    }

    .micro-list strong {
      color: #203247;
      font-size: 12px;
    }

    .micro-list span {
      color: #61758a;
      font-size: 11px;
      line-height: 1.35;
    }

    .success-card {
      border: 1px solid #b7e3d8;
      border-radius: 8px;
      background: linear-gradient(180deg, #f0fdf8 0%, #e8fbf2 100%);
      padding: 10px;
      display: grid;
      gap: 6px;
    }

    .success-card h4 {
      margin: 0;
      color: #16624a;
      font-size: 15px;
    }

    @media (max-width: 1180px) {
      .workflow-shell {
        grid-template-columns: 260px minmax(0, 1fr);
      }

      .drawer-column {
        grid-column: 1 / -1;
      }
    }

    @media (max-width: 900px) {
      .workflow-shell {
        grid-template-columns: 1fr;
      }
    }
  `],
  template: `
    <section class="workflow-shell template-setup-panel" *ngIf="setup">
      <article class="workflow-panel">
        <header class="panel-header">
          <b>Server Template Library</b>
          <span>{{ templates.length }} presets</span>
        </header>
        <div class="panel-body">
          <div class="search-shell">Search template, facility type, packs...</div>
          <div class="template-list">
            <button
              *ngFor="let template of templates"
              type="button"
              class="template-item"
              [class.active]="template.id === previewTemplateId"
              (click)="previewTemplateId = template.id"
            >
              <strong>{{ template.name }}</strong>
              <p>{{ template.version }} · {{ template.validationScore }}% validation · {{ template.packs.length }} packs</p>
              <div class="template-badges">
                <span class="badge">{{ template.status }}</span>
                <span class="badge">{{ template.packs.length }} packs</span>
                <span class="badge" *ngIf="template.conflicts.length">{{ template.conflicts.length }} warnings</span>
              </div>
            </button>
          </div>
        </div>
      </article>

      <article class="workflow-panel">
        <header class="panel-header">
          <b>Import and Facility Draft</b>
          <span>{{ facility.name }} · {{ program.name }}</span>
        </header>
        <div class="panel-body" *ngIf="selectedTemplate() as template">
          <div class="kicker">Template-First Setup</div>
          <div class="workflow-steps">
            <span class="workflow-step" [class.done]="!!setup.selectedTemplateId || setup.draftOrigin === 'blank'" [class.active]="!importDrawerOpen">Choose Template</span>
            <span class="workflow-step" [class.active]="importDrawerOpen" [class.done]="setup.draftVersion > 0">Import to Facility</span>
            <span class="workflow-step" [class.active]="setup.status === 'draft' && !importDrawerOpen" [class.done]="setup.status === 'validated' || setup.status === 'published'">Edit Facility Draft</span>
            <span class="workflow-step" [class.active]="setup.status === 'validated'" [class.done]="setup.status === 'published'">Publish</span>
          </div>

          <div class="banner" [ngClass]="setup.status === 'published' ? 'good' : unresolvedFindings() ? 'warn' : 'good'">
            <strong>{{ uxBannerTitle() }}</strong>
            <span>{{ uxBannerText() }}</span>
          </div>

          <div class="task-card">
            <div class="kicker">Server-owned preset</div>
            <h4>{{ template.name }}</h4>
            <p>{{ template.version }} · This template lives on the server. Facility users do not edit it directly.</p>
            <div class="inline-metrics">
              <span class="mini-stat"><strong>{{ template.packs.length }}</strong> packs</span>
              <span class="mini-stat"><strong>{{ template.validationScore }}%</strong> validation</span>
              <span class="mini-stat"><strong>{{ template.conflicts.length }}</strong> warnings</span>
            </div>
            <div class="action-row">
              <button type="button" class="primary" (click)="openImportDrawer()">Import Template</button>
              <button type="button" (click)="startBlankDraft.emit()">Start Blank Draft</button>
            </div>
            <small>Import is best when this facility already matches a known operating pattern. Blank draft is better when governance must be defined from scratch.</small>
          </div>

          <div class="task-card">
            <div class="kicker">Facility-owned draft</div>
            <h4>{{ facility.code }} draft using {{ currentSelectedTemplateName() }}</h4>
            <p>{{ draftOriginLabel() }} Customization remains local to this facility and program.</p>
            <div class="inline-metrics">
              <span class="mini-stat"><strong>{{ setup.status }}</strong> local status</span>
              <span class="mini-stat"><strong>v{{ setup.draftVersion }}</strong> draft version</span>
              <span class="mini-stat"><strong>{{ setup.selectedPacks.length }}</strong> selected packs</span>
              <span class="mini-stat"><strong>{{ unresolvedFindings() }}</strong> unresolved findings</span>
            </div>
            <div class="micro-list">
              <div>
                <strong>Scope</strong>
                <span>{{ facility.name }} · {{ program.name }}</span>
              </div>
              <div>
                <strong>Runtime impact</strong>
                <span>Published runtime stays unchanged until this local draft is validated and published.</span>
              </div>
            </div>
          </div>

          <div class="task-card">
            <h4>Local draft questionnaire</h4>
            <div class="question-grid">
              <label class="question-row" *ngFor="let answer of setup.answers">
                <strong>{{ answer.question }}</strong>
                <input
                  [value]="answer.answer"
                  [attr.required]="answer.required ? true : null"
                  (input)="answerChange.emit({ code: answer.code, answer: $any($event.target).value })"
                />
                <span>{{ answer.required ? 'Required before validation' : 'Optional local answer' }}</span>
              </label>
            </div>
            <div class="action-row">
              <button type="button" (click)="validate.emit()">Validate Local Draft</button>
              <button type="button" class="primary" [disabled]="!canPublish" (click)="publish.emit()">Publish Facility Version</button>
            </div>
            <small *ngIf="!canPublish">Publish unlocks only after validation passes and current role has publish authority.</small>
          </div>
        </div>
      </article>

      <article class="workflow-panel drawer-column">
        <header class="panel-header">
          <b>{{ importDrawerOpen ? 'Import Drawer' : 'Detail Drawer' }}</b>
          <small>{{ importDrawerOpen ? 'Create local draft from server preset' : 'Secondary context only' }}</small>
        </header>
        <div class="panel-body" *ngIf="selectedTemplate() as template">
          <ng-container *ngIf="importDrawerOpen; else detailDrawer">
            <div class="drawer-card">
              <div class="drawer-steps">
                <span class="drawer-step done">1 Review</span>
                <span class="drawer-step" [class.active]="importStage === 'review'" [class.done]="importStage === 'success'">2 Import</span>
                <span class="drawer-step" [class.active]="importStage === 'success'">3 Next steps</span>
              </div>

              <ng-container *ngIf="importStage === 'review'; else importSuccess">
                <h4>Import Template to Facility</h4>
                <div class="import-grid">
                  <div class="import-field">
                    <label>Server template</label>
                    <div class="import-value">{{ template.name }} · {{ template.version }}</div>
                  </div>
                  <div class="import-field">
                    <label>Target facility</label>
                    <div class="import-value">{{ facility.code }} · {{ facility.name }}</div>
                  </div>
                  <div class="import-field">
                    <label>Target program</label>
                    <div class="import-value">{{ program.name }}</div>
                  </div>
                  <div class="import-field">
                    <label>Result after import</label>
                    <div class="import-value">Create or refresh facility-owned draft for this workspace</div>
                  </div>
                </div>
                <div class="action-row">
                  <button type="button" class="primary" (click)="importSelectedTemplate()">Create Facility Draft</button>
                  <button type="button" (click)="closeImportDrawer()">Cancel</button>
                </div>
                <small class="drawer-note">Import does not publish anything. Runtime stays on the current published facility version until local draft is validated and published.</small>
              </ng-container>

              <ng-template #importSuccess>
                <div class="success-card">
                  <h4>Template imported</h4>
                  <small>{{ template.name }} is now attached to a local facility draft for {{ facility.code }} · {{ program.name }}.</small>
                  <div class="micro-list">
                    <div>
                      <strong>What changed</strong>
                      <span>The local draft was refreshed from the selected preset and remains isolated to this facility/program.</span>
                    </div>
                    <div>
                      <strong>What did not change</strong>
                      <span>Runtime behavior remains on the last published facility version until you validate and publish this draft.</span>
                    </div>
                    <div>
                      <strong>What to do next</strong>
                      <span>Review local draft questions now, then move to intake configuration when template setup is ready.</span>
                    </div>
                  </div>
                  <div class="action-row">
                    <button type="button" class="primary" (click)="closeImportDrawer()">Review Local Draft</button>
                    <button type="button" (click)="openIntakeWorkspace.emit()">Open Intake Draft</button>
                  </div>
                </div>
              </ng-template>
            </div>

            <div class="ai-card">
              <h4>Import assistant</h4>
              <ul>
                <li>Warns if the selected template is too heavy for the current facility type and program.</li>
                <li>Shows that protected preset rules remain lineage-tracked after import.</li>
                <li>Prepares local draft editing instead of changing runtime immediately.</li>
              </ul>
            </div>
          </ng-container>

          <ng-template #detailDrawer>
            <div class="drawer-card">
              <h4>Selected template detail</h4>
              <div class="detail-list">
                <div class="detail-row">
                  <strong>What this is</strong>
                  <small>Server-owned preset used as the starting point for facility configuration.</small>
                </div>
                <div class="detail-row">
                  <strong>Capability packs</strong>
                  <span>{{ template.packs.join(', ') }}</span>
                </div>
                <div class="detail-row">
                  <strong>Current local selection</strong>
                  <span>{{ currentSelectedTemplateName() }}</span>
                </div>
                <div class="detail-row">
                  <strong>Draft origin</strong>
                  <span>{{ draftOriginLabel() }}</span>
                </div>
                <div class="detail-row">
                  <strong>Published runtime</strong>
                  <span>{{ setup.status === 'published' ? 'Current draft is already live for this facility/program.' : 'Current runtime still uses the last published facility version.' }}</span>
                </div>
              </div>
            </div>

            <div class="ai-card">
              <h4>AI recommendations</h4>
              <ul>
                <li>Recommend import only after reviewing protected preset rules and pack conflicts.</li>
                <li>Prefer local overrides in the draft editor rather than copying the server template into a special variant unless governance really differs.</li>
                <li>Use facility draft publish only after questionnaire, role preview, device preview, and conflict validation pass.</li>
              </ul>
            </div>

            <div class="drawer-card">
              <h4>Local draft findings</h4>
              <div class="finding-list">
                <div class="finding" *ngFor="let finding of setup.validationFindings">
                  <span>{{ finding.label }}</span>
                  <strong class="status-chip" [ngClass]="statusClass(finding.resolved, finding.severity)">{{ finding.resolved ? 'Resolved' : finding.severity }}</strong>
                </div>
              </div>
              <small>{{ access.allowed ? access.permissionCode + ' allowed in current scope' : access.denialReason }}</small>
            </div>
          </ng-template>
        </div>
      </article>
    </section>
  `,
})
export class TemplateSetupPanelComponent implements OnChanges {
  @Input() setup: TemplateSetupState | undefined;
  @Input() templates: TemplateRecord[] = [];
  @Input({ required: true }) facility!: Facility;
  @Input({ required: true }) program!: FacilityProgram;
  @Input({ required: true }) access!: AccessDecision;
  @Output() importTemplate = new EventEmitter<string>();
  @Output() startBlankDraft = new EventEmitter<void>();
  @Output() openIntakeWorkspace = new EventEmitter<void>();
  @Output() answerChange = new EventEmitter<{ code: string; answer: string }>();
  @Output() togglePack = new EventEmitter<string>();
  @Output() validate = new EventEmitter<void>();
  @Output() publish = new EventEmitter<void>();

  previewTemplateId = '';
  importDrawerOpen = false;
  importStage: 'review' | 'success' = 'review';

  ngOnChanges(): void {
    if (!this.previewTemplateId || !this.templates.some((template) => template.id === this.previewTemplateId)) {
      this.previewTemplateId = this.setup?.selectedTemplateId || this.templates[0]?.id || '';
    }
  }

  get canPublish(): boolean {
    return !!this.setup && this.setup.status === 'validated' && this.access.allowed;
  }

  selectedTemplate(): TemplateRecord | undefined {
    return this.templates.find((template) => template.id === this.previewTemplateId) ?? this.templates[0];
  }

  currentSelectedTemplateName(): string {
    const template = this.templates.find((item) => item.id === this.setup?.selectedTemplateId);
    return template?.name || this.setup?.selectedTemplateId || 'Blank facility-authored draft';
  }

  unresolvedFindings(): number {
    return this.setup?.validationFindings.filter((finding) => !finding.resolved).length ?? 0;
  }

  importSelectedTemplate(): void {
    if (!this.previewTemplateId) return;
    this.importTemplate.emit(this.previewTemplateId);
    this.importStage = 'success';
  }

  openImportDrawer(): void {
    this.importDrawerOpen = true;
    this.importStage = 'review';
  }

  closeImportDrawer(): void {
    this.importDrawerOpen = false;
    this.importStage = 'review';
  }

  draftOriginLabel(): string {
    if (!this.setup) return 'No draft has been initialized yet.';
    return this.setup.draftOrigin === 'blank'
      ? 'This draft started blank and uses only facility-defined values.'
      : 'This draft was imported from a server preset and remains lineage-tracked.';
  }

  uxBannerTitle(): string {
    if (!this.setup) return 'No local draft';
    if (this.setup.status === 'published') return 'Facility version is published';
    if (this.setup.status === 'validated') return 'Draft is ready to publish';
    if (this.setup.draftOrigin === 'blank') return 'Blank draft needs setup';
    return 'Imported draft needs review';
  }

  uxBannerText(): string {
    if (!this.setup) return 'Start with a template import or a blank draft.';
    if (this.setup.status === 'published') return 'This facility/program is already running on the current published configuration version.';
    if (this.setup.status === 'validated') return 'Questionnaire, pack selection, and preview checks are complete. Publishing will make this version effective.';
    if (this.setup.draftOrigin === 'blank') return 'No server preset is attached. Answer the required questions, choose packs intentionally, then validate.';
    return 'The preset is imported, but local answers and validation still need attention before publish.';
  }

  statusClass(resolved: boolean, severity: string): string {
    if (resolved) return 'good';
    return severity === 'urgent' || severity === 'critical' ? 'danger' : 'warn';
  }
}

import { Component, signal } from '@angular/core';
import { CpActivityFeedComponent } from './activity-feed.component';
import { CpAiDraftReviewComponent } from './ai-draft-review.component';
import { CpAlertBannerComponent } from './alert-banner.component';
import { CpCommandPaletteComponent } from './command-palette.component';
import { CpConfirmActionComponent } from './confirm-action.component';
import { CpContextSelectorComponent } from './context-selector.component';
import { CpDraftStatusComponent } from './draft-status.component';
import { CpEmptyStateComponent } from './empty-state.component';
import { CpErrorPanelComponent } from './error-panel.component';
import { CpExceptionCardComponent } from './exception-card.component';
import { CpFilterToolbarComponent } from './filter-toolbar.component';
import { CpFormGridComponent, CpFormField } from './form-grid.component';
import { CpLoadingSkeletonComponent } from './loading-skeleton.component';
import { CpMobileRecordListComponent } from './mobile-record-list.component';
import { CpOfflineIndicatorComponent } from './offline-indicator.component';
import { CpRecordHeaderComponent } from './record-header.component';
import { CpResponsiveRecordListComponent } from './responsive-record-list.component';
import { CpResponsiveShellComponent } from './responsive-shell.component';
import { CpSecureThreadComponent } from './secure-thread.component';
import { CpSplitWorkspaceComponent } from './split-workspace.component';
import { CpStatusBadgeComponent } from './status-badge.component';
import { CpStickyActionBarComponent } from './sticky-action-bar.component';
import { CpTimelineComponent, CpTimelineEvent } from './timeline.component';
import { CpVoiceCommandConfirmationComponent } from './voice-command-confirmation.component';
import { CpWorkItemListComponent } from './work-item-list.component';
import { OperationalRecord, WorkItem } from '../domain';

@Component({
  selector: 'cp-component-gallery',
  imports: [
    CpActivityFeedComponent,
    CpAiDraftReviewComponent,
    CpAlertBannerComponent,
    CpCommandPaletteComponent,
    CpConfirmActionComponent,
    CpContextSelectorComponent,
    CpDraftStatusComponent,
    CpEmptyStateComponent,
    CpErrorPanelComponent,
    CpExceptionCardComponent,
    CpFilterToolbarComponent,
    CpFormGridComponent,
    CpLoadingSkeletonComponent,
    CpMobileRecordListComponent,
    CpOfflineIndicatorComponent,
    CpRecordHeaderComponent,
    CpResponsiveRecordListComponent,
    CpResponsiveShellComponent,
    CpSecureThreadComponent,
    CpSplitWorkspaceComponent,
    CpStatusBadgeComponent,
    CpStickyActionBarComponent,
    CpTimelineComponent,
    CpVoiceCommandConfirmationComponent,
    CpWorkItemListComponent,
  ],
  template: `
    <main class="component-gallery">
      <cp-responsive-shell title="Design System Gallery" mobileMode="Desktop table, tablet split, phone cards">
        <cp-alert-banner title="Gallery State" [messages]="['All wrappers use compact ERP density', 'Permissions and tenant context remain visible']" />
        <cp-context-selector
          [companies]="companies"
          [facilities]="facilities"
          company="Sunrise Community Services"
          facility="North Bergen Adult Day"
        />
        <cp-filter-toolbar [query]="query()" [filters]="filters" activeFilter="Urgent" (queryChange)="query.set($event)" />

        <cp-split-workspace title="Operational Archetype" detail="Record list with governed detail surface">
          <section primary>
            <cp-record-header title="Medication exception review" subtitle="Participant UC-1038 · Adult Day" status="Needs RN review" tone="urgent" />
            <cp-responsive-record-list [records]="records" />
            <cp-mobile-record-list [records]="records" />
            <cp-work-item-list [items]="workItems" />
          </section>
          <section secondary>
            <cp-exception-card
              title="Late route affects medication window"
              severity="critical"
              summary="Transport ETA creates a service and medication administration conflict."
              [blockers]="['RN review required', 'Guardian notification pending', 'Route supervisor acknowledgement missing']"
            />
            <cp-form-grid [fields]="fields" />
            <cp-draft-status state="Waiting to sync" detail="3 local edits queued with conflict protection" />
          </section>
        </cp-split-workspace>

        <section class="gallery-grid">
          <cp-status-badge label="critical" tone="critical" />
          <cp-offline-indicator [offline]="true" />
          <cp-loading-skeleton [count]="5" />
          <cp-error-panel title="Document service degraded" detail="Upload draft preserved; retry token available." />
          <cp-empty-state title="No denied claims in this filter" detail="The saved view remains available for the billing team." />
          <cp-confirm-action action="Submit claim batch" requirement="Independent approver and reauthentication required" />
          <cp-ai-draft-review
            title="AI note draft"
            state="Awaiting clinician edit"
            draft="Draft summarizes attendance, behavior support, and guardian communication from source records."
            [checks]="['Source records attached', 'No automatic submit', 'Audit trail retained']"
          />
          <cp-voice-command-confirmation command="Create incident follow-up" confirmation="Voice command converted to draft with user approval gate." />
          <cp-timeline [events]="timeline" />
          <cp-activity-feed [items]="activity" />
          <cp-secure-thread
            subject="Family update thread"
            permission="family.access"
            [messages]="[{ sender: 'Maria Lopez', body: 'Shared plan update with guardian-safe fields only.' }, { sender: 'Guardian', body: 'Confirmed pickup change for Friday.' }]"
          />
          <cp-command-palette [query]="query()" [commands]="commands" />
        </section>

        <cp-sticky-action-bar [actions]="['Save Draft', 'Validate', 'Submit']" primary="Submit" />
      </cp-responsive-shell>
    </main>
  `,
})
export class ComponentGalleryComponent {
  readonly query = signal('');
  readonly companies = ['Sunrise Community Services', 'Harbor ABA Group', 'Evergreen HCBS'];
  readonly facilities = ['North Bergen Adult Day', 'Harbor Newark ABA Center', 'Evergreen Residential East'];
  readonly filters = ['All', 'Urgent', 'Waiting', 'Ready'];
  readonly commands = ['Open participant', 'Create draft', 'Audit access', 'Review route'];
  readonly fields: CpFormField[] = [
    { label: 'Service date', value: '2026-07-23', hint: 'Required for claim readiness', required: true },
    { label: 'Authorization', value: 'AUTH-AD-4409', hint: 'Checked against payer limits', required: true },
    { label: 'Reviewer', value: 'Maria Lopez', hint: 'Cannot be original submitter', required: true },
    { label: 'Note', value: 'Medication window affected by route delay.', hint: 'Autosaved every edit', required: false },
  ];
  readonly records: OperationalRecord[] = Array.from({ length: 9 }, (_, index) => ({
    id: `gallery-op-${index + 1}`,
    tenantId: 'tenant-sunrise',
    facilityId: 'fac-north-bergen',
    label: ['Medication exception', 'Route delay', 'Authorization gap'][index % 3] + ` ${100 + index}`,
    category: ['Medication', 'Transport', 'Billing'][index % 3],
    owner: ['RN Supervisor', 'Dispatcher', 'Billing Lead'][index % 3],
    status: ['open', 'review', 'ready'][index % 3],
    severity: ['urgent', 'important', 'normal'][index % 3] as OperationalRecord['severity'],
    dueOrTime: `Today ${8 + index}:30`,
    blockers: ['Permission checked', 'Validation pending'],
  }));
  readonly workItems: WorkItem[] = Array.from({ length: 6 }, (_, index) => ({
    id: `gallery-work-${index + 1}`,
    tenantId: 'tenant-sunrise',
    title: `Cross-role task ${index + 1}`,
    type: ['task', 'approval', 'exception'][index % 3] as WorkItem['type'],
    severity: ['normal', 'important', 'urgent'][index % 3] as WorkItem['severity'],
    due: `T+${index + 1}h`,
    owner: ['Care Coordinator', 'RN', 'Billing Specialist'][index % 3],
    context: 'Shared My Work projection',
    whyItMatters: 'Keeps multi-role work deduplicated.',
    action: 'Open',
    routingReasons: ['Tenant scope', 'Role permission'],
    status: 'open',
  }));
  readonly timeline: CpTimelineEvent[] = [
    { time: '07:10', title: 'Route delay detected', detail: 'Dispatcher created transport exception.' },
    { time: '07:18', title: 'Medication window checked', detail: 'RN review gate added.' },
    { time: '07:31', title: 'Guardian-safe message drafted', detail: 'Family thread excludes restricted clinical details.' },
  ];
  readonly activity = [
    { actor: 'System', action: 'Queued local draft replay', when: '1 min ago' },
    { actor: 'Maria Lopez', action: 'Validated medication exception', when: '4 min ago' },
    { actor: 'Raj Mehta', action: 'Reviewed billing readiness', when: '8 min ago' },
  ];
}

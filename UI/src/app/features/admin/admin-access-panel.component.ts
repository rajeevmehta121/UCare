import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AccessDecision, AdminAccessProfile } from '../../domain';

@Component({
  selector: 'cp-admin-access-panel',
  imports: [NgFor],
  template: `
    <section class="admin-access-panel">
      <div class="toolbar">
        <strong>Admin Access Management</strong>
        <span>Effective access preview, role bundles, toxic-combination checks, MFA, and session revoke controls.</span>
      </div>

      <div class="admin-access-grid">
        <article class="admin-user-card" *ngFor="let profile of profiles">
          <header>
            <div>
              <b>{{ profile.displayName }}</b>
              <small>{{ profile.email }} · {{ profile.status }} · {{ profile.mfaStatus }}</small>
            </div>
            <span class="badge">{{ profile.permissionCount }} permissions</span>
          </header>

          <div class="admin-role-row">
            <span><b>Bundles</b> {{ profile.roleBundles.join(', ') }}</span>
            <span><b>Scope</b> {{ profile.facilities.join(', ') }}</span>
          </div>

          <section class="admin-subgrid">
            <div>
              <b>Access Risks</b>
              <div class="brief-row" *ngFor="let finding of profile.riskFindings">
                <span>{{ finding.label }}</span>
                <small>{{ finding.resolved ? 'resolved' : finding.severity }}</small>
              </div>
            </div>
            <div>
              <b>Sessions</b>
              <div class="admin-session-row" *ngFor="let session of profile.sessions">
                <span>{{ session.device }} · {{ session.location }} · {{ session.lastSeen }}</span>
                <small>{{ session.status }}</small>
                <button type="button" (click)="revokeSession.emit({ profileId: profile.id, sessionId: session.id })" [disabled]="!access.allowed || session.status === 'revoked'">Revoke</button>
              </div>
            </div>
          </section>

          <footer>
            <button type="button" (click)="preview.emit(profile.id)" [disabled]="!access.allowed">Preview Access</button>
            <button type="button" (click)="roleChange.emit({ profileId: profile.id, roleBundle: 'Incident Closer' })" [disabled]="!access.allowed">Request Incident Closer</button>
            <span>{{ profile.pendingRoleChange || 'no pending role change' }}</span>
          </footer>
        </article>
      </div>
    </section>
  `,
})
export class AdminAccessPanelComponent {
  @Input() profiles: AdminAccessProfile[] = [];
  @Input({ required: true }) access!: AccessDecision;
  @Output() preview = new EventEmitter<string>();
  @Output() revokeSession = new EventEmitter<{ profileId: string; sessionId: string }>();
  @Output() roleChange = new EventEmitter<{ profileId: string; roleBundle: string }>();
}

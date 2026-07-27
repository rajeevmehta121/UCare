import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output, computed } from '@angular/core';
import { AccessService } from '../../access.service';
import { ScreenRouteDefinition } from '../../screen-registry';

interface ScreenNavSection {
  label: string;
  items: ScreenRouteDefinition[];
}

@Component({
  selector: 'cp-app-side-nav',
  imports: [NgFor],
  styles: [`
    :host { display: contents; }
    .nav {
      background: #1b2634;
      color: #d8e2ee;
      padding: 12px 10px;
      display: grid;
      align-content: start;
      gap: 12px;
      border-right: 1px solid rgba(255, 255, 255, 0.08);
    }
    .nav-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 2px 6px 10px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .nav-logo {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      display: grid;
      place-items: center;
      background: #f1ead8;
      color: #31404f;
      font-size: 12px;
      font-weight: 800;
    }
    .nav-brand-copy {
      min-width: 0;
      display: grid;
      gap: 1px;
    }
    .nav-brand-copy strong {
      color: #ffffff;
      font-size: 13px;
      line-height: 1.1;
    }
    .nav-brand-copy small {
      color: #95a6ba;
      font-size: 10.5px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .nav-card {
      display: grid;
      gap: 4px;
      padding: 10px 12px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 16px;
      background: #243243;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
    }
    .nav-card-label {
      color: #8fa3b8;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .nav-card strong {
      color: #ffffff;
      font-size: 13px;
      line-height: 1.2;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .nav-card small {
      color: #a9b7c8;
      font-size: 10.5px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .nav-section {
      display: grid;
      gap: 6px;
    }
    .nav-section-label {
      margin: 0;
      padding: 0 8px;
      color: #8ea2b9;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    .nav-section-body {
      display: grid;
      gap: 4px;
      padding: 6px;
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 20px;
      background: #243243;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
    }
    .nav-item {
      width: 100%;
      min-height: 38px;
      height: 38px;
      display: block;
      margin: 0;
      padding: 0 10px;
      border: 1px solid transparent;
      border-radius: 13px;
      background: transparent;
      color: inherit;
      text-align: left;
      position: relative;
    }
    .nav-item-line {
      height: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    .nav-item-label {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 12.5px;
      font-weight: 600;
      color: #dfe7f1;
    }
    .nav-item-mode {
      color: #9bb0c6;
      font-size: 10.5px;
      flex: 0 0 auto;
    }
    .nav-item:hover {
      background: #2a3b4f;
      border-color: rgba(159, 188, 214, 0.16);
    }
    .nav-item.active {
      background: #28414a;
      border-color: rgba(119, 210, 195, 0.28);
      box-shadow: inset 3px 0 0 #96efe0, inset 0 0 0 1px rgba(150, 239, 224, 0.08);
    }
    .nav-item.active .nav-item-label,
    .nav-item.active .nav-item-mode {
      color: #f3fbfa;
    }
    .nav-item.blocked {
      opacity: 0.52;
    }
  `],
  template: `
    <aside class="nav">
      <div class="nav-brand">
        <div class="nav-logo">UC</div>
        <div class="nav-brand-copy">
          <strong>UCare</strong>
          <small>{{ tenantName || tenantCode }} · {{ facilityCode }}</small>
        </div>
      </div>

      <div class="nav-card">
        <span class="nav-card-label">User</span>
        <strong>{{ currentUserLabel || 'Signed in user' }}</strong>
        <small>{{ facilityName || facilityCode }}</small>
      </div>

      <section class="nav-section" *ngFor="let section of sections()">
        <header class="nav-section-label">{{ section.label }}</header>
        <div class="nav-section-body">
          <button
            *ngFor="let screen of section.items"
            type="button"
            class="nav-item"
            [class.active]="activeScreenId === screen.id"
            [class.blocked]="!isAllowed(screen)"
            [attr.title]="isAllowed(screen) ? screen.label : denialReason(screen)"
            (click)="open(screen)"
          >
            <span class="nav-item-line">
              <span class="nav-item-label">{{ screen.label }}</span>
              <small class="nav-item-mode">{{ screen.mobile }}</small>
            </span>
          </button>
        </div>
      </section>
    </aside>
  `,
})
export class AppSideNavComponent {
  @Input() screens: ScreenRouteDefinition[] = [];
  @Input() activeScreenId = 'work';
  @Input() currentUserLabel = '';
  @Input() tenantCode = '';
  @Input() tenantName = '';
  @Input() facilityCode = '';
  @Input() facilityName = '';
  @Output() screenChange = new EventEmitter<string>();

  readonly sections = computed<ScreenNavSection[]>(() => {
    const orderedSections: ScreenNavSection['label'][] = ['Workspace', 'Operations', 'Coordination', 'Governance', 'Platform'];
    return orderedSections
      .map((label) => ({ label, items: this.screens.filter((screen) => screen.section === label) }))
      .filter((section) => section.items.length > 0);
  });

  constructor(private readonly access: AccessService) {}

  open(screen: ScreenRouteDefinition): void {
    if (!this.isAllowed(screen)) return;
    this.screenChange.emit(screen.id);
  }

  isAllowed(screen: ScreenRouteDefinition): boolean {
    return this.access.evaluate(screen.permission).allowed;
  }

  denialReason(screen: ScreenRouteDefinition): string {
    return this.access.evaluate(screen.permission).denialReason ?? `${screen.label} is not available in the current role context.`;
  }
}

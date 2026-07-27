import { NgFor, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Facility, Persona, Tenant } from '../../domain';

@Component({
  selector: 'cp-app-topbar',
  imports: [FormsModule, NgFor, NgIf],
  styles: [':host { display: contents; }'],
  template: `
    <header class="topbar">
      <div class="brand">
        <strong>UCare</strong>
        <span>Operations Platform</span>
      </div>
      <label class="select-label">
        User
        <select [ngModel]="selectedPersonaId" (ngModelChange)="personaChange.emit($event)">
          <option *ngFor="let persona of personas" [value]="persona.id">
            {{ persona.displayName }}{{ persona.demoOnly ? ' - DEMO ONLY' : '' }}
          </option>
        </select>
      </label>
      <label class="select-label">
        Company
        <select [ngModel]="selectedTenantId" (ngModelChange)="tenantChange.emit($event)">
          <option *ngFor="let tenant of tenants" [value]="tenant.id" [disabled]="!personaTenantIds.includes(tenant.id)">
            {{ tenant.code }} · {{ tenant.name }}
          </option>
        </select>
      </label>
      <label class="select-label context">
        Facility
        <select [ngModel]="selectedFacilityId" (ngModelChange)="facilityChange.emit($event)">
          <option *ngFor="let facility of facilities" [value]="facility.id">{{ facility.code }} · {{ facility.name }}</option>
        </select>
      </label>
      <input class="search" type="search" placeholder="Search people, tasks, claims, routes..." [ngModel]="query" (ngModelChange)="queryChange.emit($event)" />
      <button class="icon-btn" type="button" aria-label="Toggle offline" [class.active]="offline" (click)="offlineToggle.emit()">Offline</button>
      <button class="icon-btn" type="button" aria-label="Toggle density" (click)="densityToggle.emit()">Density</button>
      <button *ngIf="showLogout" class="icon-btn" type="button" aria-label="Logout" [title]="currentUserLabel ? 'Logout ' + currentUserLabel : 'Logout'" (click)="logout.emit()">
        Logout
      </button>
    </header>
  `,
})
export class AppTopbarComponent {
  @Input() personas: Persona[] = [];
  @Input() tenants: Tenant[] = [];
  @Input() facilities: Facility[] = [];
  @Input() personaTenantIds: string[] = [];
  @Input() selectedPersonaId = '';
  @Input() selectedTenantId = '';
  @Input() selectedFacilityId = '';
  @Input() query = '';
  @Input() offline = false;
  @Input() showLogout = false;
  @Input() currentUserLabel = '';
  @Output() personaChange = new EventEmitter<string>();
  @Output() tenantChange = new EventEmitter<string>();
  @Output() facilityChange = new EventEmitter<string>();
  @Output() queryChange = new EventEmitter<string>();
  @Output() offlineToggle = new EventEmitter<void>();
  @Output() densityToggle = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();
}

import { NgFor, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LookupValue, Organization, TemplateRecord } from '../../domain';

export interface FacilityOnboardingDraftPayload {
  name: string;
  facilityType: string;
  organizationId: string;
  address: string;
  serviceAreaDescription: string;
  regionTags: string[];
  timeZone: string;
  capacity: number;
  operatingHours: string;
  primaryAdministrator: string;
  localContactName: string;
  localContactPhone: string;
  transportationEnabled: boolean;
  medicationEnabled: boolean;
  goLiveDate: string;
  serviceLines: string;
  payerModel: string;
  familyAccess: string;
  intakeModel: string;
  intakeStartMode: 'template' | 'blank';
  selectedTemplateId: string;
  selectedTemplateName: string;
}

type WizardStep = 'identity' | 'footprint' | 'operating' | 'review';

@Component({
  selector: 'cp-facility-onboarding-wizard',
  imports: [FormsModule, NgFor, NgIf],
  styles: [`
    :host {
      position: fixed;
      inset: 0;
      z-index: 25;
      display: grid;
      place-items: center;
    }

    .wizard-backdrop {
      position: absolute;
      inset: 0;
      background: rgba(15, 23, 42, 0.38);
      backdrop-filter: blur(5px);
    }

    .wizard-shell {
      position: relative;
      width: min(1180px, calc(100vw - 32px));
      height: min(860px, calc(100dvh - 40px));
      max-height: calc(100dvh - 40px);
      overflow: hidden;
      border: 1px solid #d7e2ef;
      border-radius: 18px;
      background: linear-gradient(180deg, #f9fbff 0%, #ffffff 100%);
      box-shadow: 0 28px 64px rgba(15, 23, 42, 0.24);
      display: grid;
      grid-template-columns: 280px minmax(0, 1fr);
    }

    .wizard-rail {
      display: grid;
      align-content: start;
      gap: 16px;
      padding: 22px 18px;
      min-height: 0;
      overflow: auto;
      color: #eff7ff;
      background:
        radial-gradient(circle at top right, rgba(136, 221, 206, 0.22), transparent 26%),
        linear-gradient(180deg, #17314c 0%, #1d3751 48%, #163047 100%);
      border-right: 1px solid rgba(255, 255, 255, 0.08);
    }

    .rail-brand {
      display: grid;
      gap: 4px;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .rail-brand strong {
      font-size: 24px;
      line-height: 1;
      letter-spacing: 0;
    }

    .rail-brand span,
    .rail-brand small,
    .rail-note,
    .step-copy p,
    .preview-card span,
    .preview-card small {
      color: rgba(229, 240, 251, 0.82);
      font-size: 12px;
      line-height: 1.45;
    }

    .step-list {
      display: grid;
      gap: 10px;
    }

    .step-item {
      display: grid;
      grid-template-columns: 28px minmax(0, 1fr);
      gap: 10px;
      align-items: start;
      padding: 10px 12px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.04);
    }

    .step-item.active {
      border-color: rgba(121, 219, 201, 0.44);
      background: linear-gradient(180deg, rgba(111, 210, 195, 0.16) 0%, rgba(255, 255, 255, 0.05) 100%);
      box-shadow: inset 3px 0 0 #7adbc9;
    }

    .step-item.done {
      border-color: rgba(121, 219, 201, 0.28);
      background: rgba(111, 210, 195, 0.08);
    }

    .step-badge {
      width: 28px;
      height: 28px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.1);
      color: #fff;
      font-size: 12px;
      font-weight: 800;
    }

    .step-item.active .step-badge {
      background: linear-gradient(180deg, #dffaf4 0%, #bdf0e4 100%);
      color: #114545;
    }

    .step-copy {
      display: grid;
      gap: 2px;
      min-width: 0;
    }

    .step-copy strong {
      color: #fff;
      font-size: 13px;
      line-height: 1.25;
    }

    .preview-card {
      display: grid;
      gap: 8px;
      padding: 14px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.06);
    }

    .preview-card b {
      color: #ffffff;
      font-size: 14px;
    }

    .preview-kpi {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }

    .preview-kpi div {
      min-width: 0;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.05);
      padding: 10px;
      display: grid;
      gap: 3px;
    }

    .preview-kpi strong {
      color: #fff;
      font-size: 16px;
      line-height: 1;
    }

    .wizard-main {
      min-width: 0;
      min-height: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      background:
        radial-gradient(circle at top right, rgba(111, 210, 195, 0.15), transparent 20%),
        linear-gradient(180deg, #fbfdff 0%, #f5f9fd 100%);
    }

    .wizard-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      gap: 16px;
      padding: 22px 24px 16px;
      border-bottom: 1px solid #e4ebf4;
      background: linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(247,250,254,0.95) 100%);
    }

    .wizard-header-copy {
      display: grid;
      gap: 4px;
      min-width: 0;
    }

    .wizard-header-copy span {
      color: #5d7390;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: .06em;
      text-transform: uppercase;
    }

    .wizard-header-copy strong {
      color: #173357;
      font-size: 28px;
      line-height: 1.08;
    }

    .wizard-header-copy p,
    .review-list small,
    .summary-chip span,
    .summary-chip small,
    .field-grid label,
    .field-note,
    .choice-card small,
    .toggle-card small {
      margin: 0;
      color: #60758f;
      font-size: 12px;
      line-height: 1.45;
    }

    .header-actions {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .ghost-btn,
    .primary-btn,
    .secondary-btn {
      height: 38px;
      border-radius: 10px;
      padding: 0 14px;
      font: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }

    .ghost-btn {
      border: 1px solid #d4dfea;
      background: linear-gradient(180deg, #ffffff 0%, #f5f8fc 100%);
      color: #2a3e56;
    }

    .primary-btn {
      border: 1px solid #245b8f;
      background: linear-gradient(180deg, #2a669d 0%, #245b8f 100%);
      color: #fff;
      box-shadow: 0 10px 18px rgba(36, 91, 143, 0.18);
    }

    .secondary-btn {
      border: 1px solid #7adbc9;
      background: linear-gradient(180deg, #f0fdf9 0%, #e4faf3 100%);
      color: #124240;
    }

    .primary-btn:disabled,
    .secondary-btn:disabled,
    .ghost-btn:disabled {
      opacity: .56;
      cursor: not-allowed;
      box-shadow: none;
    }

    .wizard-body {
      flex: 1 1 auto;
      padding: 22px 24px;
      min-height: 0;
      overflow: auto;
      display: grid;
      gap: 18px;
      align-content: start;
    }

    .question-panel {
      display: grid;
      gap: 14px;
      padding: 18px;
      border: 1px solid #dfe8f2;
      border-radius: 18px;
      background: linear-gradient(180deg, #ffffff 0%, #f9fbff 100%);
      box-shadow: 0 14px 30px rgba(15, 23, 42, 0.06);
    }

    .question-panel h3 {
      margin: 0;
      color: #173357;
      font-size: 18px;
      line-height: 1.15;
    }

    .question-panel p {
      margin: 0;
      color: #60758f;
      font-size: 12px;
      line-height: 1.45;
    }

    .field-grid {
      display: grid;
      gap: 12px;
    }

    .field-grid.two {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .field-grid.three {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .field-grid label {
      display: grid;
      gap: 5px;
      font-weight: 700;
      color: #29415a;
    }

    .field-grid input,
    .field-grid select,
    .field-grid textarea {
      width: 100%;
      border: 1px solid #d6e1ed;
      border-radius: 10px;
      background: linear-gradient(180deg, #ffffff 0%, #f6faff 100%);
      padding: 0 12px;
      font: inherit;
      color: #203247;
      box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.03);
    }

    .field-grid input,
    .field-grid select {
      height: 40px;
    }

    .field-grid textarea {
      min-height: 84px;
      padding-top: 10px;
      padding-bottom: 10px;
      resize: vertical;
    }

    .choice-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }

    .choice-card {
      border: 1px solid #dce6f2;
      border-radius: 16px;
      background: linear-gradient(180deg, #ffffff 0%, #f7fbff 100%);
      padding: 14px;
      display: grid;
      gap: 8px;
      cursor: pointer;
      text-align: left;
      font: inherit;
      min-height: 132px;
      align-content: start;
      justify-items: start;
      white-space: normal;
      transition: border-color .15s ease, box-shadow .15s ease, transform .15s ease;
    }

    .choice-card:hover {
      transform: translateY(-1px);
      border-color: #bfd4e9;
      box-shadow: 0 10px 20px rgba(36, 91, 143, 0.08);
    }

    .choice-card.active {
      border-color: #7adbc9;
      background: linear-gradient(180deg, #f3fffc 0%, #e8fbf5 100%);
      box-shadow: 0 14px 24px rgba(58, 145, 132, 0.12);
    }

    .choice-card strong {
      display: block;
      color: #173357;
      font-size: 13px;
      line-height: 1.25;
    }

    .choice-card small {
      display: block;
    }

    .choice-chip {
      display: inline-flex;
      align-items: center;
      min-height: 20px;
      padding: 0 8px;
      border: 1px solid #d6e1ed;
      border-radius: 999px;
      background: linear-gradient(180deg, #fbfdff 0%, #f2f7fc 100%);
      color: #5b6f88;
      font-size: 10px;
      font-weight: 700;
      width: fit-content;
    }

    .toggle-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }

    .setup-mode-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
      align-items: stretch;
    }

    .mode-card {
      appearance: none;
      -webkit-appearance: none;
      height: auto;
      min-height: 108px;
      align-content: start;
      justify-items: stretch;
      overflow: hidden;
      white-space: normal;
      border: 1px solid #dce6f2;
      border-radius: 16px;
      background: linear-gradient(180deg, #ffffff 0%, #f7fbff 100%);
      padding: 14px;
      display: grid;
      gap: 8px;
      cursor: pointer;
      text-align: left;
      font: inherit;
      transition: border-color .15s ease, box-shadow .15s ease, transform .15s ease;
    }

    .mode-card:focus,
    .mode-card:focus-visible {
      outline: none;
    }

    .mode-card:hover {
      border-color: #bfd4e9;
      box-shadow: 0 10px 20px rgba(36, 91, 143, 0.08);
    }

    .mode-card.active {
      border-color: #7adbc9;
      background: linear-gradient(180deg, #f3fffc 0%, #e8fbf5 100%);
      box-shadow: 0 14px 24px rgba(58, 145, 132, 0.12);
    }

    .mode-card header {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 8px;
      align-items: start;
      min-width: 0;
    }

    .mode-card strong {
      color: #173357;
      font-size: 14px;
      line-height: 1.2;
      min-width: 0;
      white-space: normal;
    }

    .mode-card b {
      color: #173357;
      font-size: 12px;
      line-height: 1.2;
    }

    .mode-card-copy {
      display: grid;
      gap: 3px;
      min-width: 0;
    }

    .mode-card-copy span {
      display: block;
      color: #60758f;
      font-size: 12px;
      line-height: 1.45;
      white-space: normal;
    }

    .mode-card-copy small {
      display: block;
      color: #7a8ea6;
      font-size: 11px;
      line-height: 1.4;
      white-space: normal;
    }

    .mode-card .choice-chip {
      justify-self: end;
    }

    .template-browser {
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(300px, .85fr);
      gap: 12px;
      align-items: start;
    }

    .template-list,
    .template-preview {
      border: 1px solid #dfe8f2;
      border-radius: 16px;
      background: linear-gradient(180deg, #ffffff 0%, #f9fbff 100%);
      overflow: hidden;
    }

    .template-list-header,
    .template-preview-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      border-bottom: 1px solid #e6edf6;
      background: linear-gradient(180deg, #fbfdff 0%, #f4f8fd 100%);
    }

    .template-list-header strong,
    .template-preview-header strong {
      color: #173357;
      font-size: 13px;
      line-height: 1.2;
    }

    .template-list-body {
      max-height: 260px;
      overflow: auto;
      display: grid;
    }

    .template-card {
      border: 0;
      border-top: 1px solid #eef3f9;
      background: #fff;
      padding: 12px 14px;
      display: grid;
      gap: 7px;
      text-align: left;
      font: inherit;
      cursor: pointer;
      transition: background .15s ease, box-shadow .15s ease;
    }

    .template-card:first-child {
      border-top: 0;
    }

    .template-card:hover {
      background: #f8fbff;
    }

    .template-card.active {
      background: linear-gradient(180deg, #effcf8 0%, #e7f9f4 100%);
      box-shadow: inset 3px 0 0 #69cbb7;
    }

    .template-card-title {
      display: flex;
      justify-content: space-between;
      align-items: start;
      gap: 10px;
    }

    .template-card-title strong {
      color: #173357;
      font-size: 13px;
      line-height: 1.25;
    }

    .template-meta,
    .template-pack-list,
    .template-preview p {
      margin: 0;
      color: #60758f;
      font-size: 12px;
      line-height: 1.45;
    }

    .template-score {
      display: inline-flex;
      align-items: center;
      min-height: 22px;
      padding: 0 8px;
      border-radius: 999px;
      background: linear-gradient(180deg, #eef7ff 0%, #e4f0fc 100%);
      color: #245b8f;
      font-size: 11px;
      font-weight: 800;
      white-space: nowrap;
    }

    .template-pack-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .template-pack-list span,
    .preview-pill {
      display: inline-flex;
      align-items: center;
      min-height: 22px;
      padding: 0 8px;
      border: 1px solid #d9e5f1;
      border-radius: 999px;
      background: linear-gradient(180deg, #fbfdff 0%, #f3f7fc 100%);
      color: #5c7189;
      font-size: 11px;
      font-weight: 700;
    }

    .template-preview-body {
      display: grid;
      gap: 12px;
      padding: 14px;
    }

    .template-preview h4 {
      margin: 0;
      color: #173357;
      font-size: 18px;
      line-height: 1.15;
    }

    .template-preview-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }

    .template-preview-grid div {
      padding: 10px;
      border: 1px solid #dfe8f2;
      border-radius: 12px;
      background: linear-gradient(180deg, #ffffff 0%, #f7fbff 100%);
      display: grid;
      gap: 3px;
    }

    .template-preview-grid span {
      color: #60758f;
      font-size: 11px;
      line-height: 1.2;
    }

    .template-preview-grid strong {
      color: #173357;
      font-size: 16px;
      line-height: 1.1;
    }

    .template-status-note {
      padding: 12px 14px;
      border: 1px dashed #d9e5f1;
      border-radius: 14px;
      background: linear-gradient(180deg, #fbfdff 0%, #f6faff 100%);
      color: #60758f;
      font-size: 12px;
      line-height: 1.5;
    }

    .template-preview-section {
      border: 1px solid #e2eaf4;
      border-radius: 14px;
      background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
      overflow: hidden;
    }

    .template-preview-section header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-bottom: 1px solid #e8eef7;
      background: linear-gradient(180deg, #fbfdff 0%, #f4f8fd 100%);
    }

    .template-preview-section header strong {
      color: #173357;
      font-size: 12px;
      line-height: 1.2;
    }

    .template-preview-section header small,
    .template-preview-list li span,
    .template-preview-summary span {
      color: #60758f;
      font-size: 11px;
      line-height: 1.35;
    }

    .template-preview-summary {
      display: grid;
      gap: 4px;
      padding: 12px;
    }

    .template-preview-summary strong {
      color: #173357;
      font-size: 13px;
      line-height: 1.25;
    }

    .template-preview-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
    }

    .template-preview-list li {
      display: grid;
      gap: 3px;
      padding: 10px 12px;
      border-top: 1px solid #edf3f9;
    }

    .template-preview-list li:first-child {
      border-top: 0;
    }

    .template-preview-list li strong {
      color: #173357;
      font-size: 12px;
      line-height: 1.25;
    }

    .toggle-card {
      border: 1px solid #dce6f2;
      border-radius: 16px;
      background: linear-gradient(180deg, #ffffff 0%, #f7fbff 100%);
      padding: 14px;
      display: grid;
      gap: 8px;
    }

    .toggle-card header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }

    .toggle-card header strong {
      color: #173357;
      font-size: 13px;
    }

    .switch {
      position: relative;
      width: 42px;
      height: 24px;
      border-radius: 999px;
      background: #d7e1ee;
      border: 0;
      cursor: pointer;
      transition: background .15s ease;
    }

    .switch::after {
      content: '';
      position: absolute;
      top: 3px;
      left: 3px;
      width: 18px;
      height: 18px;
      border-radius: 999px;
      background: #fff;
      box-shadow: 0 2px 4px rgba(15, 23, 42, 0.16);
      transition: transform .15s ease;
    }

    .switch.on {
      background: linear-gradient(180deg, #7adbc9 0%, #51bbaa 100%);
    }

    .switch.on::after {
      transform: translateX(18px);
    }

    .summary-row {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
    }

    .summary-chip {
      border: 1px solid #dce6f2;
      border-radius: 16px;
      background: linear-gradient(180deg, #ffffff 0%, #f7fbff 100%);
      padding: 14px;
      display: grid;
      gap: 4px;
    }

    .summary-chip strong {
      color: #173357;
      font-size: 16px;
      line-height: 1.1;
    }

    .review-list {
      display: grid;
      gap: 10px;
    }

    .review-item {
      display: grid;
      gap: 4px;
      padding: 12px 14px;
      border: 1px solid #dde7f2;
      border-left-width: 4px;
      border-radius: 12px;
      background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
    }

    .review-item:nth-child(1) { border-left-color: #4f83bf; }
    .review-item:nth-child(2) { border-left-color: #46a39f; }
    .review-item:nth-child(3) { border-left-color: #d3893f; }
    .review-item:nth-child(4) { border-left-color: #7b69c6; }

    .review-item strong {
      color: #173357;
      font-size: 13px;
      line-height: 1.25;
    }

    .review-layout {
      display: grid;
      grid-template-columns: minmax(0, 1.2fr) minmax(300px, .8fr);
      gap: 12px;
      align-items: start;
    }

    .review-stack {
      display: grid;
      gap: 12px;
    }

    .review-section {
      border: 1px solid #dfe8f2;
      border-radius: 16px;
      background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
      overflow: hidden;
    }

    .review-section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      border-bottom: 1px solid #e6edf6;
      background: linear-gradient(180deg, #fbfdff 0%, #f4f8fd 100%);
    }

    .review-section-header strong {
      color: #173357;
      font-size: 13px;
      line-height: 1.2;
    }

    .review-section-header small,
    .review-grid span,
    .artifact-row small,
    .artifact-row span,
    .review-text-list li,
    .preview-note {
      color: #60758f;
      font-size: 12px;
      line-height: 1.45;
    }

    .review-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0;
    }

    .review-grid div {
      padding: 12px 14px;
      border-top: 1px solid #edf3f9;
      display: grid;
      gap: 4px;
      min-width: 0;
    }

    .review-grid div:nth-child(odd) {
      border-right: 1px solid #edf3f9;
    }

    .review-grid strong,
    .artifact-row strong {
      color: #173357;
      font-size: 14px;
      line-height: 1.25;
    }

    .review-grid.full-width {
      grid-template-columns: 1fr;
    }

    .review-grid.full-width div:nth-child(odd) {
      border-right: 0;
    }

    .review-chip-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 12px 14px 14px;
      border-top: 1px solid #edf3f9;
    }

    .review-text-list {
      margin: 0;
      padding: 12px 14px 14px 30px;
      display: grid;
      gap: 6px;
      border-top: 1px solid #edf3f9;
    }

    .artifact-list {
      display: grid;
    }

    .artifact-row {
      display: grid;
      gap: 4px;
      padding: 12px 14px;
      border-top: 1px solid #edf3f9;
    }

    .artifact-row:first-child {
      border-top: 0;
    }

    .preview-note {
      padding: 12px 14px 14px;
      border-top: 1px solid #edf3f9;
    }

    .wizard-footer {
      flex: 0 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 16px 24px 22px;
      border-top: 1px solid #e4ebf4;
      background: linear-gradient(180deg, rgba(247,250,254,0.96) 0%, rgba(255,255,255,0.98) 100%);
    }

    .footer-note {
      color: #60758f;
      font-size: 12px;
      line-height: 1.45;
    }

    .footer-actions {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    @media (max-width: 980px) {
      .wizard-shell {
        grid-template-columns: 1fr;
        height: calc(100dvh - 20px);
        max-height: calc(100dvh - 20px);
        width: min(100vw - 20px, 980px);
      }

      .wizard-rail {
        display: none;
      }

      .choice-grid,
      .setup-mode-grid,
      .template-browser,
      .template-preview-grid,
      .toggle-grid,
      .summary-row,
      .review-layout,
      .review-grid,
      .field-grid.two,
      .field-grid.three {
        grid-template-columns: 1fr;
      }

      .review-grid div:nth-child(odd) {
        border-right: 0;
      }

      .wizard-header,
      .wizard-footer {
        flex-direction: column;
        align-items: stretch;
      }

      .header-actions,
      .footer-actions {
        width: 100%;
        justify-content: flex-end;
      }
    }

    @media (max-height: 900px) {
      .wizard-shell {
        height: calc(100dvh - 24px);
        max-height: calc(100dvh - 24px);
      }

      .wizard-rail {
        padding: 18px 16px;
        gap: 12px;
      }

      .step-item,
      .preview-card {
        padding: 12px;
      }

      .wizard-header {
        padding: 18px 20px 14px;
      }

      .wizard-body {
        padding: 18px 20px;
      }

      .wizard-footer {
        padding: 14px 20px 18px;
      }
    }
  `],
  template: `
    <div class="wizard-backdrop" (click)="close.emit()"></div>

    <section class="wizard-shell" role="dialog" aria-modal="true" aria-label="New facility onboarding">
      <aside class="wizard-rail">
        <div class="rail-brand">
          <small>{{ tenantCode }} facility onboarding</small>
          <strong>Create a new site</strong>
          <span>Answer a few operational questions first. The system will create a draft facility, core program, template baseline, and intake draft together.</span>
        </div>

        <div class="step-list">
          <div class="step-item" *ngFor="let step of steps; let i = index" [class.active]="activeStep === step.id" [class.done]="i < activeIndex()">
            <span class="step-badge">{{ i + 1 }}</span>
            <div class="step-copy">
              <strong>{{ step.label }}</strong>
              <p>{{ step.description }}</p>
            </div>
          </div>
        </div>

        <div class="preview-card">
          <b>Draft preview</b>
          <span>{{ model.name || 'New facility draft' }}</span>
          <small>{{ selectedTypeLabel() }} · {{ selectedOrganizationName() }}</small>
          <div class="preview-kpi">
            <div>
              <span>Generated code</span>
              <strong>{{ projectedCode() }}</strong>
              <small>Assigned at draft creation</small>
            </div>
            <div>
              <span>Core program</span>
              <strong>{{ suggestedProgramName() }}</strong>
              <small>Preloaded from facility type</small>
            </div>
          </div>
          <div class="rail-note">
            Next, the user lands directly in the facility setup workspace to refine the draft and publish when ready.
          </div>
        </div>
      </aside>

      <section class="wizard-main">
        <header class="wizard-header">
          <div class="wizard-header-copy">
            <span>New facility</span>
            <strong>{{ activeStepLabel() }}</strong>
            <p>{{ activeStepDescription() }}</p>
          </div>

          <div class="header-actions">
            <button type="button" class="ghost-btn" (click)="close.emit()">Cancel</button>
          </div>
        </header>

        <div class="wizard-body">
          <article class="question-panel" *ngIf="activeStep === 'identity'">
            <h3>What kind of facility are you adding?</h3>
            <p>Start with operating type and ownership. This governs the template baseline, allowed programs, and intake shape.</p>

            <div class="field-grid two">
              <label>
                Facility name
                <input [(ngModel)]="model.name" placeholder="Sunrise Mercer Community Services" />
              </label>
              <label>
                Owning organization
                <select [(ngModel)]="model.organizationId">
                  <option *ngFor="let organization of organizations" [ngValue]="organization.id">{{ organization.dbaName || organization.legalName }}</option>
                </select>
              </label>
            </div>

            <div class="choice-grid">
              <button
                type="button"
                class="choice-card"
                *ngFor="let option of facilityTypeOptions"
                [class.active]="model.facilityType === option.code"
                (click)="selectFacilityType(option.code)"
              >
                <span class="choice-chip">{{ facilityModeLabel(option.code) }}</span>
                <strong>{{ option.label }}</strong>
                <small>{{ facilityTypeNarrative(option.code) }}</small>
              </button>
            </div>
          </article>

          <article class="question-panel" *ngIf="activeStep === 'footprint'">
            <h3>Where and how will this facility operate?</h3>
            <p>{{ requiresServiceArea() ? 'Define the service area that operations, routing, and intake should treat as the facility footprint.' : 'Define the physical site so capacity, staffing, and operations all point to the same location.' }}</p>

            <div class="field-grid three">
              <label>
                Time zone
                <input [(ngModel)]="model.timeZone" placeholder="America/New_York" />
              </label>
              <label>
                Capacity
                <input type="number" min="1" [(ngModel)]="model.capacity" />
              </label>
              <label>
                Operating hours
                <input [(ngModel)]="model.operatingHours" placeholder="Mon-Fri 08:00-17:00" />
              </label>
            </div>

            <div class="field-grid two">
              <label *ngIf="!requiresServiceArea()">
                Building address
                <textarea [(ngModel)]="model.address" placeholder="192 Demo Care Way, New Jersey"></textarea>
              </label>
              <label>
                {{ requiresServiceArea() ? 'Service area' : 'Service area or coverage note' }}
                <textarea [(ngModel)]="model.serviceAreaDescription" [placeholder]="requiresServiceArea() ? 'Mercer, Middlesex, Essex, and Union counties' : 'Optional region or service footprint note'"></textarea>
              </label>
            </div>

            <div class="field-grid two">
              <label>
                Region tags
                <input [(ngModel)]="regionTagsText" placeholder="Central NJ, South Region" />
              </label>
              <div class="field-note">Region tags help compare facilities without creating extra hierarchy. Use comma-separated values that users will actually search.</div>
            </div>
          </article>

          <article class="question-panel" *ngIf="activeStep === 'operating'">
            <h3>What should launch with this facility?</h3>
            <p>Capture the launch posture now so the draft starts with the right program baseline, intake template strategy, and operational capabilities.</p>

            <div class="setup-mode-grid">
              <button type="button" class="mode-card" [class.active]="model.intakeStartMode === 'template'" (click)="selectIntakeStartMode('template')">
                <header>
                  <strong>Import published template</strong>
                  <span class="choice-chip">{{ eligibleTemplates().length }} available</span>
                </header>
                <div class="mode-card-copy">
                  <span>Start from a compatible server template for this facility type.</span>
                  <small>Preview the full baseline now, then refine answers and packs after the draft is created.</small>
                </div>
              </button>
              <button type="button" class="mode-card" [class.active]="model.intakeStartMode === 'blank'" (click)="selectIntakeStartMode('blank')">
                <header>
                  <strong>Start blank and build locally</strong>
                  <span class="choice-chip">Facility-authored</span>
                </header>
                <div class="mode-card-copy">
                  <span>Create the facility with a blank intake draft and no attached server template.</span>
                  <small>The team will define referral sources, evidence gates, routing, and publish rules inside intake configuration.</small>
                </div>
              </button>
            </div>

            <div class="template-browser" *ngIf="model.intakeStartMode === 'template' && eligibleTemplates().length">
              <section class="template-list">
                <header class="template-list-header">
                  <strong>Published templates</strong>
                  <small>{{ eligibleTemplates().length }} compatible with {{ selectedTypeLabel() }}</small>
                </header>
                <div class="template-list-body">
                  <button
                    type="button"
                    class="template-card"
                    *ngFor="let template of eligibleTemplates()"
                    [class.active]="model.selectedTemplateId === template.id"
                    (click)="selectTemplate(template.id)"
                  >
                    <div class="template-card-title">
                      <strong>{{ template.name }}</strong>
                      <span class="template-score">{{ template.validationScore }}</span>
                    </div>
                    <p class="template-meta">{{ template.version }} · {{ template.packs.length }} packs · {{ templateConflictLabel(template) }}</p>
                    <p class="template-meta">{{ templateNarrative(template) }}</p>
                    <div class="template-pack-list">
                      <span *ngFor="let pack of template.packs.slice(0, 4)">{{ pack }}</span>
                      <span *ngIf="template.packs.length > 4">+{{ template.packs.length - 4 }} more</span>
                    </div>
                  </button>
                </div>
              </section>

              <section class="template-preview" *ngIf="selectedTemplate() as template">
                <header class="template-preview-header">
                  <strong>Template preview</strong>
                  <small>{{ selectedTypeLabel() }} starter baseline</small>
                </header>
                <div class="template-preview-body">
                  <div>
                    <h4>{{ template.name }}</h4>
                    <p>{{ templateNarrative(template) }}</p>
                  </div>
                  <div class="template-preview-grid">
                    <div>
                      <span>Validation score</span>
                      <strong>{{ template.validationScore }}</strong>
                    </div>
                    <div>
                      <span>Capability packs</span>
                      <strong>{{ template.packs.length }}</strong>
                    </div>
                    <div>
                      <span>Readiness notes</span>
                      <strong>{{ template.conflicts.length }}</strong>
                    </div>
                  </div>
                  <div class="template-pack-list">
                    <span *ngFor="let pack of template.packs">{{ pack }}</span>
                  </div>

                  <section class="template-preview-section">
                    <header>
                      <strong>What will be imported</strong>
                      <small>Starting posture</small>
                    </header>
                    <div class="template-preview-summary">
                      <strong>{{ templatePreviewHeadline() }}</strong>
                      <span>{{ templateChoiceSubline() }}</span>
                    </div>
                  </section>

                  <section class="template-preview-section">
                    <header>
                      <strong>Required intake sections</strong>
                      <small>What the form will require</small>
                    </header>
                    <ul class="template-preview-list">
                      <li *ngFor="let item of previewRequiredSections()">
                        <strong>{{ item.label }}</strong>
                        <span>{{ item.detail }}</span>
                      </li>
                    </ul>
                  </section>

                  <section class="template-preview-section">
                    <header>
                      <strong>Enabled intake sources</strong>
                      <small>Who can start intake</small>
                    </header>
                    <ul class="template-preview-list">
                      <li *ngFor="let item of previewReferralChannels()">
                        <strong>{{ item.label }}</strong>
                        <span>{{ item.detail }}</span>
                      </li>
                    </ul>
                  </section>

                  <section class="template-preview-section">
                    <header>
                      <strong>Evidence and governance gates</strong>
                      <small>What blocks movement</small>
                    </header>
                    <ul class="template-preview-list">
                      <li *ngFor="let item of previewRequiredDocuments()">
                        <strong>{{ item.label }}</strong>
                        <span>{{ item.detail }}</span>
                      </li>
                    </ul>
                  </section>
                </div>
              </section>
            </div>

            <div class="template-status-note" *ngIf="model.intakeStartMode === 'template' && !eligibleTemplates().length">
              No compatible published template exists for {{ selectedTypeLabel() }} in this tenant yet. Start blank, then save your facility-authored intake as a reusable template later.
            </div>

            <div class="template-status-note" *ngIf="model.intakeStartMode === 'blank'">
              Blank start means the system creates the facility, core program, and intake draft without attaching a server template. Users will define sources, required evidence, duplicate controls, movement rules, and publish checks inside the facility workspace.
            </div>

            <div class="summary-row">
              <div class="summary-chip">
                <span>Program baseline</span>
                <strong>{{ suggestedProgramName() }}</strong>
                <small>{{ model.serviceLines }}</small>
              </div>
              <div class="summary-chip">
                <span>Intake model</span>
                <strong>{{ model.intakeModel }}</strong>
                <small>Seeded into template answers</small>
              </div>
              <div class="summary-chip">
                <span>Intake start</span>
                <strong>{{ model.intakeStartMode === 'template' ? 'Template import' : 'Blank draft' }}</strong>
                <small>{{ model.intakeStartMode === 'template' ? (selectedTemplate()?.name || 'Select one published template') : 'Facility-authored intake setup' }}</small>
              </div>
              <div class="summary-chip">
                <span>Payer model</span>
                <strong>{{ model.payerModel }}</strong>
                <small>Can be edited after draft creation</small>
              </div>
              <div class="summary-chip">
                <span>Family access</span>
                <strong>{{ model.familyAccess }}</strong>
                <small>Initial portal posture</small>
              </div>
            </div>

            <div class="field-grid two">
              <label>
                Primary administrator
                <input [(ngModel)]="model.primaryAdministrator" />
              </label>
              <label>
                Go-live date
                <input [(ngModel)]="model.goLiveDate" placeholder="2026-08-15" />
              </label>
              <label>
                Local contact
                <input [(ngModel)]="model.localContactName" />
              </label>
              <label>
                Local contact phone
                <input [(ngModel)]="model.localContactPhone" placeholder="+1 609-555-0198" />
              </label>
            </div>

            <div class="toggle-grid">
              <article class="toggle-card">
                <header>
                  <strong>Transportation capability</strong>
                  <button type="button" class="switch" [class.on]="model.transportationEnabled" (click)="model.transportationEnabled = !model.transportationEnabled"></button>
                </header>
                <small>Enable if the facility will operate route, pickup, or transport handoff workflows from the start.</small>
              </article>
              <article class="toggle-card">
                <header>
                  <strong>Medication capability</strong>
                  <button type="button" class="switch" [class.on]="model.medicationEnabled" (click)="model.medicationEnabled = !model.medicationEnabled"></button>
                </header>
                <small>Enable if medication profile, pass, refusal, or order workflows should be prepared in this facility draft.</small>
              </article>
            </div>
          </article>

          <article class="question-panel" *ngIf="activeStep === 'review'">
            <h3>Review the draft that will be created</h3>
            <p>This creates a draft facility, one primary program, template setup draft, and intake configuration draft. Nothing is published yet.</p>

            <div class="review-layout">
              <div class="review-stack">
                <section class="review-section">
                  <header class="review-section-header">
                    <strong>Facility draft</strong>
                    <small>{{ projectedCode() }} will be assigned on save</small>
                  </header>
                  <div class="review-grid">
                    <div>
                      <span>Facility name</span>
                      <strong>{{ model.name }}</strong>
                    </div>
                    <div>
                      <span>Facility type</span>
                      <strong>{{ selectedTypeLabel() }}</strong>
                    </div>
                    <div>
                      <span>Owning organization</span>
                      <strong>{{ selectedOrganizationName() }}</strong>
                    </div>
                    <div>
                      <span>Lifecycle status</span>
                      <strong>Draft</strong>
                    </div>
                    <div>
                      <span>{{ requiresServiceArea() ? 'Service area' : 'Building address' }}</span>
                      <strong>{{ requiresServiceArea() ? model.serviceAreaDescription : model.address }}</strong>
                    </div>
                    <div>
                      <span>Time zone / operating hours</span>
                      <strong>{{ model.timeZone }} · {{ model.operatingHours }}</strong>
                    </div>
                    <div>
                      <span>Capacity</span>
                      <strong>{{ model.capacity }}</strong>
                    </div>
                    <div>
                      <span>Region tags</span>
                      <strong>{{ regionTagsText || 'No region tag provided yet' }}</strong>
                    </div>
                  </div>
                </section>

                <section class="review-section">
                  <header class="review-section-header">
                    <strong>Program and launch baseline</strong>
                    <small>What operations will inherit on day one</small>
                  </header>
                  <div class="review-grid">
                    <div>
                      <span>Core program</span>
                      <strong>{{ suggestedProgramName() }}</strong>
                    </div>
                    <div>
                      <span>Go-live date</span>
                      <strong>{{ model.goLiveDate }}</strong>
                    </div>
                    <div>
                      <span>Service lines</span>
                      <strong>{{ model.serviceLines }}</strong>
                    </div>
                    <div>
                      <span>Intake model</span>
                      <strong>{{ model.intakeModel }}</strong>
                    </div>
                    <div>
                      <span>Payer model</span>
                      <strong>{{ model.payerModel }}</strong>
                    </div>
                    <div>
                      <span>Family access</span>
                      <strong>{{ model.familyAccess }}</strong>
                    </div>
                    <div>
                      <span>Primary administrator</span>
                      <strong>{{ model.primaryAdministrator }}</strong>
                    </div>
                    <div>
                      <span>Local contact</span>
                      <strong>{{ model.localContactName }}{{ model.localContactPhone ? ' · ' + model.localContactPhone : '' }}</strong>
                    </div>
                  </div>
                  <div class="review-chip-row">
                    <span class="preview-pill" [class.active]="model.transportationEnabled">{{ model.transportationEnabled ? 'Transportation enabled' : 'Transportation off at launch' }}</span>
                    <span class="preview-pill" [class.active]="model.medicationEnabled">{{ model.medicationEnabled ? 'Medication enabled' : 'Medication off at launch' }}</span>
                  </div>
                </section>

                <section class="review-section">
                  <header class="review-section-header">
                    <strong>Intake starting point</strong>
                    <small>{{ model.intakeStartMode === 'template' ? 'Server template import' : 'Blank facility-authored draft' }}</small>
                  </header>
                  <div class="review-grid" *ngIf="model.intakeStartMode === 'template' && selectedTemplate() as template">
                    <div>
                      <span>Template</span>
                      <strong>{{ template.name }}</strong>
                    </div>
                    <div>
                      <span>Version</span>
                      <strong>{{ template.version }}</strong>
                    </div>
                    <div>
                      <span>Validation score</span>
                      <strong>{{ template.validationScore }}</strong>
                    </div>
                    <div>
                      <span>Readiness notes</span>
                      <strong>{{ template.conflicts.length || 0 }}</strong>
                    </div>
                  </div>
                  <div class="preview-note" *ngIf="model.intakeStartMode === 'template' && selectedTemplate() as template">
                    {{ templateNarrative(template) }}
                  </div>
                  <div class="review-chip-row" *ngIf="model.intakeStartMode === 'template' && selectedTemplate() as template">
                    <span class="preview-pill" *ngFor="let pack of template.packs">{{ pack }}</span>
                  </div>
                  <div class="review-grid full-width" *ngIf="model.intakeStartMode === 'blank'">
                    <div>
                      <span>Draft type</span>
                      <strong>Blank intake draft</strong>
                    </div>
                    <div>
                      <span>What the team will do next</span>
                      <strong>Define sources, evidence gates, duplicate controls, movement rules, and publish checks in the facility workspace.</strong>
                    </div>
                  </div>
                </section>
              </div>

              <div class="review-stack">
                <section class="review-section">
                  <header class="review-section-header">
                    <strong>Artifacts that will be created</strong>
                    <small>Nothing becomes active yet</small>
                  </header>
                  <div class="artifact-list">
                    <div class="artifact-row">
                      <strong>Facility record</strong>
                      <span>{{ model.name }} with draft lifecycle, locked facility type after approval, and facility-scoped metadata.</span>
                    </div>
                    <div class="artifact-row">
                      <strong>Core program</strong>
                      <span>{{ suggestedProgramName() }} seeded with the launch service baseline and capability posture.</span>
                    </div>
                    <div class="artifact-row">
                      <strong>Template setup draft</strong>
                      <span>{{ model.intakeStartMode === 'template' ? (selectedTemplate()?.name || 'Selected template') + ' imported with editable answers and packs.' : 'Blank local template-setup draft with facility-authored answers and packs.' }}</span>
                    </div>
                    <div class="artifact-row">
                      <strong>Intake configuration draft</strong>
                      <span>{{ model.intakeStartMode === 'template' ? 'Template lineage remains attached for preview, validation, and later publish.' : 'No server template is attached; intake governance starts as a local facility draft.' }}</span>
                    </div>
                  </div>
                </section>

                <section class="review-section">
                  <header class="review-section-header">
                    <strong>What you can edit after save</strong>
                    <small>Before approve and publish</small>
                  </header>
                  <ul class="review-text-list">
                    <li>Facility metadata such as address, contacts, operating hours, region tags, and go-live posture.</li>
                    <li>Program baseline, payer model, family access, and launch capability packs.</li>
                    <li>Template answers, selected packs, intake sources, evidence gates, duplicate rules, routing, and validation checks.</li>
                    <li>Facility type stays editable only while this first definition remains in draft.</li>
                  </ul>
                </section>
              </div>
            </div>
          </article>
        </div>

        <footer class="wizard-footer">
          <div class="footer-note">{{ footerNote() }}</div>
          <div class="footer-actions">
            <button type="button" class="ghost-btn" (click)="back()" [disabled]="activeIndex() === 0">Back</button>
            <button type="button" class="secondary-btn" *ngIf="activeStep !== 'review'" (click)="next()" [disabled]="!canContinue()">Next</button>
            <button type="button" class="primary-btn" *ngIf="activeStep === 'review'" (click)="submit()" [disabled]="!canContinue()">Create Draft</button>
          </div>
        </footer>
      </section>
    </section>
  `,
})
export class FacilityOnboardingWizardComponent implements OnInit {
  @Input() tenantCode = '';
  @Input() organizations: Organization[] = [];
  @Input() facilityTypeOptions: LookupValue[] = [];
  @Input() templates: TemplateRecord[] = [];
  @Input() currentUserName = '';
  @Input() defaultTimeZone = 'America/New_York';
  @Input() suggestedRegionTags: string[] = [];
  @Input() existingFacilityCount = 0;
  @Input() today = '';
  @Output() close = new EventEmitter<void>();
  @Output() create = new EventEmitter<FacilityOnboardingDraftPayload>();

  readonly steps: { id: WizardStep; label: string; description: string }[] = [
    { id: 'identity', label: 'Identity', description: 'Choose facility type and ownership.' },
    { id: 'footprint', label: 'Footprint', description: 'Define address or service area.' },
    { id: 'operating', label: 'Operating baseline', description: 'Capture launch posture and capabilities.' },
    { id: 'review', label: 'Review', description: 'Confirm the draft that will be created.' },
  ];

  activeStep: WizardStep = 'identity';
  regionTagsText = '';
  model: FacilityOnboardingDraftPayload = {
    name: '',
    facilityType: '',
    organizationId: '',
    address: '',
    serviceAreaDescription: '',
    regionTags: [],
    timeZone: 'America/New_York',
    capacity: 48,
    operatingHours: 'Mon-Fri 08:00-17:00',
    primaryAdministrator: '',
    localContactName: '',
    localContactPhone: '',
    transportationEnabled: false,
    medicationEnabled: false,
    goLiveDate: '',
    serviceLines: '',
    payerModel: '',
    familyAccess: '',
    intakeModel: '',
    intakeStartMode: 'template',
    selectedTemplateId: '',
    selectedTemplateName: '',
  };

  ngOnInit(): void {
    const defaultType = this.facilityTypeOptions[0]?.code ?? 'adult-day-center';
    const defaultOrganization = this.organizations[0]?.id ?? '';
    this.regionTagsText = this.suggestedRegionTags.join(', ');
    this.model = {
      ...this.model,
      facilityType: defaultType,
      organizationId: defaultOrganization,
      timeZone: this.defaultTimeZone || 'America/New_York',
      primaryAdministrator: this.currentUserName,
      localContactName: this.currentUserName,
      goLiveDate: this.today,
    };
    this.applyTypeDefaults(defaultType);
    this.syncTemplateChoice();
  }

  activeIndex(): number {
    return this.steps.findIndex((step) => step.id === this.activeStep);
  }

  activeStepLabel(): string {
    return this.steps.find((step) => step.id === this.activeStep)?.label ?? 'Identity';
  }

  activeStepDescription(): string {
    return this.steps.find((step) => step.id === this.activeStep)?.description ?? '';
  }

  next(): void {
    if (!this.canContinue()) return;
    const nextStep = this.steps[this.activeIndex() + 1];
    if (nextStep) this.activeStep = nextStep.id;
  }

  back(): void {
    const previous = this.steps[this.activeIndex() - 1];
    if (previous) this.activeStep = previous.id;
  }

  canContinue(): boolean {
    if (this.activeStep === 'identity') {
      return !!this.model.name.trim() && !!this.model.facilityType && !!this.model.organizationId;
    }
    if (this.activeStep === 'footprint') {
      const hasLocation = this.requiresServiceArea()
        ? !!this.model.serviceAreaDescription.trim()
        : !!this.model.address.trim();
      return hasLocation && !!this.model.timeZone.trim() && this.model.capacity > 0 && !!this.model.operatingHours.trim();
    }
    if (this.activeStep === 'operating') {
      const templateSatisfied = this.model.intakeStartMode === 'blank' || !!this.model.selectedTemplateId;
      return !!this.model.primaryAdministrator.trim()
        && !!this.model.goLiveDate.trim()
        && !!this.model.serviceLines.trim()
        && !!this.model.intakeModel.trim()
        && templateSatisfied;
    }
    return this.canContinueForReview();
  }

  canContinueForReview(): boolean {
    return !!this.model.name.trim()
      && !!this.model.facilityType
      && !!this.model.organizationId
      && !!this.model.timeZone.trim()
      && this.model.capacity > 0
      && !!this.model.goLiveDate.trim();
  }

  selectFacilityType(code: string): void {
    this.model.facilityType = code;
    this.applyTypeDefaults(code);
    this.model.intakeStartMode = 'template';
    this.syncTemplateChoice();
  }

  selectIntakeStartMode(mode: 'template' | 'blank'): void {
    this.model.intakeStartMode = mode;
    if (mode === 'template') {
      this.syncTemplateChoice();
      return;
    }
    this.model.selectedTemplateId = '';
    this.model.selectedTemplateName = `${this.selectedTypeLabel()} Blank Intake Draft`;
  }

  selectTemplate(templateId: string): void {
    const template = this.eligibleTemplates().find((item) => item.id === templateId);
    if (!template) return;
    this.model.intakeStartMode = 'template';
    this.model.selectedTemplateId = template.id;
    this.model.selectedTemplateName = template.name;
  }

  requiresServiceArea(): boolean {
    return this.model.facilityType === 'home-community-service-area';
  }

  selectedTypeLabel(): string {
    return this.facilityTypeOptions.find((item) => item.code === this.model.facilityType)?.label ?? 'Facility';
  }

  selectedOrganizationName(): string {
    const organization = this.organizations.find((item) => item.id === this.model.organizationId);
    return organization?.dbaName || organization?.legalName || 'Organization';
  }

  projectedCode(): string {
    return `${this.tenantCode.slice(0, 3)}-${(this.existingFacilityCount + 1).toString().padStart(2, '0')}`;
  }

  suggestedProgramName(): string {
    return `${this.selectedTypeLabel()} Core Program`;
  }

  eligibleTemplates(): TemplateRecord[] {
    const family = this.templateFamilyKey(this.model.facilityType);
    return this.templates.filter((template) => {
      const text = `${template.id} ${template.name}`.toLowerCase();
      return family.some((key) => text.includes(key));
    });
  }

  selectedTemplate(): TemplateRecord | undefined {
    return this.eligibleTemplates().find((item) => item.id === this.model.selectedTemplateId)
      ?? this.eligibleTemplates()[0];
  }

  templateChoiceHeadline(): string {
    return this.model.intakeStartMode === 'blank'
      ? 'Build intake configuration in the facility workspace'
      : this.selectedTemplate()?.name ?? 'Select a starter template';
  }

  templateChoiceSubline(): string {
    if (this.model.intakeStartMode === 'blank') {
      return 'A blank, facility-authored intake draft will be created. The team will define sources, evidence gates, routing, and publish rules after the facility is saved.';
    }
    const template = this.selectedTemplate();
    if (!template) {
      return 'No compatible published template is available for this facility type yet.';
    }
    return `${template.packs.length} capability packs, validation score ${template.validationScore}, version ${template.version}.`;
  }

  templatePreviewHeadline(): string {
    if (this.model.intakeStartMode === 'blank') {
      return 'No server template will be attached to the initial intake draft.';
    }

    return `${this.selectedTypeLabel()} intake will start from a published baseline and remain editable in the facility workspace.`;
  }

  templateNarrative(template: TemplateRecord): string {
    const text = `${template.id} ${template.name}`.toLowerCase();
    if (text.includes('rapid-start')) return 'Best when the team needs the fastest operational go-live with minimal tuning.';
    if (text.includes('memory')) return 'Optimized for memory-support oversight, medication review, and family visibility.';
    if (text.includes('full-campus')) return 'Broader operational coverage with stronger analytics and partner coordination.';
    if (text.includes('discharge')) return 'Designed for faster referral turnaround and hospital-driven intake.';
    if (text.includes('dementia')) return 'Higher-touch home support and family coordination from day one.';
    if (text.includes('shared-fleet')) return 'Better for overflow routing, partner handoff, and shared transportation governance.';
    if (text.includes('rider-intake')) return 'Focused on rider setup, pickup authority, and dispatch readiness.';
    if (text.includes('school-community')) return 'Balances multiple intake origins across clinic, school, and community services.';
    if (text.includes('high-touch-family')) return 'Adds more family communication rigor and analytics visibility.';
    return `Published baseline for ${this.selectedTypeLabel().toLowerCase()} operations with editable packs and answers after draft creation.`;
  }

  templateConflictLabel(template: TemplateRecord): string {
    return template.conflicts.length ? `${template.conflicts.length} readiness notes` : 'No preset conflicts';
  }

  previewRequiredSections(): { label: string; detail: string }[] {
    switch (this.model.facilityType) {
      case 'aba-clinic':
        return [
          { label: 'Person and guardian identity', detail: 'Legal identity, guardian authority, demographics, and contact coverage.' },
          { label: 'Diagnosis and clinical referral', detail: 'Assessment readiness, diagnosis packet, and referral provenance.' },
          { label: 'Payer and authorization baseline', detail: 'Commercial or Medicaid authorization posture before service planning.' },
          { label: 'Requested service and scheduling preference', detail: 'Clinic availability, parent training, and therapy scheduling intent.' },
        ];
      case 'adult-day-center':
      case 'memory-care':
        return [
          { label: 'Visit pattern and caregiver schedule', detail: 'Attendance pattern, day schedule, and family/caregiver coordination.' },
          { label: 'ADL/IADL and supervision profile', detail: 'Supervision, acuity, and support needs that drive placement and staffing.' },
          { label: 'Medication and nurse review', detail: 'Medication capability, nursing review, and clinically sensitive flags.' },
          { label: 'Transportation and pickup authority', detail: this.model.facilityType === 'memory-care' ? 'Optional for memory-support sites without transport operations.' : 'Required when transport or assisted pickup is part of launch.' },
        ];
      case 'home-community-service-area':
      case 'assisted-living':
        return [
          { label: 'Visit pattern and consumer-directed settings', detail: 'How services recur, who directs them, and where they occur.' },
          { label: 'ADL/IADL and caregiver matching profile', detail: 'Task needs, skill matching, and assignment eligibility.' },
          { label: 'Mileage, geography, and travel rules', detail: 'Coverage, travel burden, and routing implications for services.' },
          { label: 'Family and home access coordination', detail: 'Entry, communication, and safety/access instructions before first visit.' },
        ];
      case 'transportation-depot':
        return [
          { label: 'Rider profile and pickup authority', detail: 'Who can ride, who can release, and what authority is required.' },
          { label: 'Service window and route compatibility', detail: 'Pickup/dropoff timing and route eligibility for dispatch.' },
          { label: 'Mobility and safety profile', detail: 'Escort needs, mobility concerns, and vehicle-readiness constraints.' },
        ];
      default:
        return [
          { label: 'Core intake identity', detail: 'Required demographic and authority fields for first-time intake.' },
          { label: 'Operating profile', detail: 'Program-specific intake profile needed before acceptance.' },
          { label: 'Decision and enrollment readiness', detail: 'Required answers that must exist before publish or enrollment.' },
        ];
    }
  }

  previewReferralChannels(): { label: string; detail: string }[] {
    switch (this.model.facilityType) {
      case 'aba-clinic':
        return [
          { label: 'Walk-in / front desk inquiry', detail: 'Owned by ABA Intake Coordinator · 2h SLA.' },
          { label: 'Family self-referral', detail: 'Owned by ABA Intake Coordinator · 4h SLA.' },
          { label: 'Provider referral', detail: 'Owned by Clinical Intake Reviewer · 8h SLA.' },
        ];
      case 'adult-day-center':
      case 'memory-care':
        return [
          { label: 'Walk-in / family visit', detail: 'Owned by Intake Coordinator · 2h SLA.' },
          { label: 'Hospital discharge referral', detail: 'Owned by Intake Coordinator · 2h SLA.' },
          { label: 'Family / guardian inquiry', detail: 'Owned by Family Liaison · 6h SLA.' },
        ];
      case 'home-community-service-area':
      case 'assisted-living':
        return [
          { label: 'Walk-in / office inquiry', detail: 'Owned by Home Care Intake Coordinator · 4h SLA.' },
          { label: 'Hospital discharge referral', detail: 'Owned by Home Care Intake Coordinator · 2h SLA.' },
          { label: 'Family / guardian inquiry', detail: 'Owned by Home Care Intake Coordinator · 6h SLA.' },
        ];
      case 'transportation-depot':
        return [
          { label: 'Dispatch intake', detail: 'Owned by Transportation Dispatcher · 1h SLA.' },
          { label: 'Facility transfer request', detail: 'Owned by Transportation Dispatcher · 2h SLA.' },
        ];
      default:
        return [
          { label: 'Standard intake source', detail: 'Facility-owned referral source with governed review.' },
        ];
    }
  }

  previewRequiredDocuments(): { label: string; detail: string }[] {
    switch (this.model.facilityType) {
      case 'aba-clinic':
        return [
          { label: 'Clinical referral or intake request', detail: 'Referral stage · provider-sourced required evidence.' },
          { label: 'Coverage / authorization baseline', detail: 'Eligibility stage · payer-sourced required evidence.' },
          { label: 'Guardian consent package', detail: 'Enrollment stage · family-sourced required evidence.' },
        ];
      case 'adult-day-center':
      case 'memory-care':
        return [
          { label: 'Home care order / assessment', detail: 'Referral stage · provider evidence required before movement.' },
          { label: 'Service location and access instructions', detail: 'Referral stage · family evidence required before scheduling.' },
          { label: 'Authorization / payer readiness', detail: 'Eligibility stage · payer evidence required before acceptance.' },
          { label: 'Pickup / release authority', detail: this.model.facilityType === 'memory-care' ? 'Optional unless transport is launched locally.' : 'Enrollment stage · family evidence required before transport handoff.' },
        ];
      case 'home-community-service-area':
      case 'assisted-living':
        return [
          { label: 'Service order / assessment', detail: 'Referral stage · provider evidence required.' },
          { label: 'Home service location and access instructions', detail: 'Referral stage · family evidence required.' },
          { label: 'Authorization / payer readiness', detail: 'Eligibility stage · payer evidence required.' },
          { label: 'Consumer-directed worker approval', detail: 'Enrollment stage · optional family evidence for consumer-directed setups.' },
        ];
      case 'transportation-depot':
        return [
          { label: 'Pickup and drop-off instructions', detail: 'Referral stage · internal dispatch evidence required.' },
          { label: 'Transport authorization baseline', detail: 'Eligibility stage · payer evidence when transport authorization applies.' },
          { label: 'Release / escort authority', detail: 'Enrollment stage · family evidence required before rider activation.' },
        ];
      default:
        return [
          { label: 'Required intake evidence', detail: 'Governed evidence set must be satisfied before publish or acceptance.' },
        ];
    }
  }

  facilityModeLabel(code: string): string {
    return code === 'home-community-service-area' ? 'Service area' : 'Site based';
  }

  facilityTypeNarrative(code: string): string {
    switch (code) {
      case 'aba-clinic':
        return 'Therapy-focused intake, scheduling, and family/provider coordination.';
      case 'adult-day-center':
        return 'Attendance, transportation, meals, and adult day operational readiness.';
      case 'memory-care':
        return 'Memory-support operations with family communication and clinical review emphasis.';
      case 'assisted-living':
        return 'Residential support with operational, medication, and compliance readiness.';
      case 'group-home':
        return 'Residential habilitation and staff-scoped service operations.';
      case 'home-community-service-area':
        return 'Geographic service coverage rather than one physical facility footprint.';
      case 'transportation-depot':
        return 'Dispatch, routes, pickups, and transport-only operating setup.';
      default:
        return 'Configure the right draft posture for this operating model.';
    }
  }

  footerNote(): string {
    if (this.activeStep === 'identity') return 'Choose the governing facility type first. It controls template eligibility, default program posture, and intake draft shape.';
    if (this.activeStep === 'footprint') return 'Use a physical address for building-based sites. Use service area for home and community operating models.';
    if (this.activeStep === 'operating') return 'Decide whether intake starts from a published template or from a blank facility-authored draft. Both remain editable after the draft is created.';
    return 'Draft creation is safe. Nothing becomes live until review, validation, and publish happen later.';
  }

  submit(): void {
    if (!this.canContinue()) return;
    this.create.emit({
      ...this.model,
      regionTags: this.regionTagsText.split(',').map((item) => item.trim()).filter(Boolean),
      address: this.model.address.trim(),
      serviceAreaDescription: this.model.serviceAreaDescription.trim(),
      name: this.model.name.trim(),
      primaryAdministrator: this.model.primaryAdministrator.trim(),
      localContactName: this.model.localContactName.trim(),
      localContactPhone: this.model.localContactPhone.trim(),
      operatingHours: this.model.operatingHours.trim(),
      timeZone: this.model.timeZone.trim(),
      serviceLines: this.model.serviceLines.trim(),
      payerModel: this.model.payerModel.trim(),
      familyAccess: this.model.familyAccess.trim(),
      intakeModel: this.model.intakeModel.trim(),
      intakeStartMode: this.model.intakeStartMode,
      selectedTemplateId: this.model.selectedTemplateId,
      selectedTemplateName: this.model.selectedTemplateName,
    });
  }

  private applyTypeDefaults(code: string): void {
    const label = this.facilityTypeOptions.find((item) => item.code === code)?.label ?? 'Facility';
    const currentName = this.model.name.trim();
    this.model.name = !currentName || /^New .* Facility$/i.test(currentName)
      ? `New ${label} Facility`
      : this.model.name;

    switch (code) {
      case 'adult-day-center':
        this.model.serviceLines = 'Adult day, meals, transportation, and daily attendance';
        this.model.payerModel = 'Medicaid waiver with attendance and transportation overlays';
        this.model.familyAccess = 'Standard family portal with attendance and form visibility';
        this.model.intakeModel = 'Referral, screening, and enrollment with transportation readiness';
        this.model.transportationEnabled = true;
        this.model.medicationEnabled = true;
        break;
      case 'home-community-service-area':
        this.model.serviceLines = 'Home care, personal care, respite, and community support';
        this.model.payerModel = 'Authorization with community travel and EVV overlays';
        this.model.familyAccess = 'High family visibility for scheduling and document follow-up';
        this.model.intakeModel = 'Service-area intake with routing, caregiver match, and home access review';
        this.model.transportationEnabled = false;
        this.model.medicationEnabled = false;
        break;
      case 'transportation-depot':
        this.model.serviceLines = 'Dispatch, rider onboarding, route readiness, and fleet operations';
        this.model.payerModel = 'Contract and attendance-linked transportation billing';
        this.model.familyAccess = 'Pickup and route visibility only';
        this.model.intakeModel = 'Rider intake with route eligibility and pickup authority validation';
        this.model.transportationEnabled = true;
        this.model.medicationEnabled = false;
        break;
      case 'aba-clinic':
        this.model.serviceLines = 'Clinic ABA, assessment, and parent training';
        this.model.payerModel = 'Commercial and Medicaid ABA authorizations';
        this.model.familyAccess = 'Standard family portal with evaluation and consent workflow';
        this.model.intakeModel = 'Family, provider, and payer-driven ABA intake';
        this.model.transportationEnabled = false;
        this.model.medicationEnabled = false;
        break;
      default:
        this.model.serviceLines = `${label} core services`;
        this.model.payerModel = 'Managed care with facility-scoped program overlays';
        this.model.familyAccess = 'Standard family portal access';
        this.model.intakeModel = `${label} intake with governed local review`;
        this.model.transportationEnabled = false;
        this.model.medicationEnabled = false;
        break;
    }
  }

  private syncTemplateChoice(): void {
    const templates = this.eligibleTemplates();
    if (!templates.length) {
      this.model.intakeStartMode = 'blank';
      this.model.selectedTemplateId = '';
      this.model.selectedTemplateName = `${this.selectedTypeLabel()} Blank Intake Draft`;
      return;
    }

    if (this.model.intakeStartMode === 'blank') {
      this.model.selectedTemplateId = '';
      this.model.selectedTemplateName = `${this.selectedTypeLabel()} Blank Intake Draft`;
      return;
    }

    const selected = templates.find((item) => item.id === this.model.selectedTemplateId) ?? templates[0];
    this.model.intakeStartMode = 'template';
    this.model.selectedTemplateId = selected.id;
    this.model.selectedTemplateName = selected.name;
  }

  private templateFamilyKey(facilityType: string): string[] {
    switch (facilityType) {
      case 'aba-clinic':
        return ['aba'];
      case 'adult-day-center':
      case 'memory-care':
        return ['adult-day', 'memory'];
      case 'home-community-service-area':
      case 'assisted-living':
        return ['tpl-home', 'home care', 'dementia'];
      case 'transportation-depot':
        return ['transport'];
      case 'group-home':
        return ['group-home', 'residential', 'idd'];
      default:
        return [facilityType.toLowerCase()];
    }
  }
}

import { NgFor, NgIf, TitleCasePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccessDecision, Facility, FacilityProgram, IntakeConfigurationState, LookupValue, Organization, Participant, TemplateSetupState, WorkItem } from '../../domain';

type FacilityWorkspaceView = 'overview' | 'definition' | 'programs' | 'intake' | 'compliance' | 'review';

@Component({
  selector: 'cp-facility-management-panel',
  imports: [FormsModule, NgFor, NgIf, TitleCasePipe],
  styles: [`
    :host { display: block; }

    .facility-management-shell {
      display: grid;
      gap: 8px;
      margin-bottom: 8px;
    }

    .shell-toolbar {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 10px;
      align-items: end;
    }

    .shell-title {
      display: grid;
      gap: 3px;
      min-width: 0;
    }

    .shell-title strong {
      color: #18314f;
      font-size: 14px;
    }

    .shell-title small {
      color: #5d7390;
      font-size: 11px;
      line-height: 1.35;
    }

    .shell-summary-band {
      display: grid;
      grid-template-columns: repeat(4, minmax(110px, 1fr));
      gap: 6px;
      min-width: 0;
    }

    .shell-summary-chip {
      min-width: 0;
      min-height: 56px;
      border: 1px solid #d9e4f2;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #f3f8ff 100%);
      padding: 7px 10px;
      display: grid;
      gap: 2px;
      box-shadow: 0 10px 24px rgba(30, 41, 59, 0.06);
    }

    .shell-summary-chip span,
    .shell-summary-chip small {
      color: #61758a;
      font-size: 10px;
    }

    .shell-summary-chip strong {
      color: #18283a;
      font-size: 18px;
      line-height: 1;
    }

    .shell-summary-chip:nth-child(1) {
      background: linear-gradient(180deg, #ffffff 0%, #eef6ff 100%);
      border-color: #cfe1f5;
      box-shadow: inset 0 3px 0 #5b8ec9, 0 10px 24px rgba(30, 41, 59, 0.06);
    }

    .shell-summary-chip:nth-child(2) {
      background: linear-gradient(180deg, #ffffff 0%, #f2fbfb 100%);
      border-color: #cfe9e6;
      box-shadow: inset 0 3px 0 #46a39f, 0 10px 24px rgba(30, 41, 59, 0.06);
    }

    .shell-summary-chip:nth-child(3) {
      background: linear-gradient(180deg, #ffffff 0%, #fff7ef 100%);
      border-color: #efd9bf;
      box-shadow: inset 0 3px 0 #d3893f, 0 10px 24px rgba(30, 41, 59, 0.06);
    }

    .shell-summary-chip:nth-child(4) {
      background: linear-gradient(180deg, #ffffff 0%, #f4f1ff 100%);
      border-color: #ddd4f7;
      box-shadow: inset 0 3px 0 #7b69c6, 0 10px 24px rgba(30, 41, 59, 0.06);
    }

    .facility-layout {
      display: grid;
      grid-template-columns: 320px minmax(0, 1fr);
      gap: 8px;
      align-items: start;
    }

    .panel-card {
      min-width: 0;
      border: 1px solid #dbe5f2;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #f9fbfe 100%);
      box-shadow: 0 14px 30px rgba(15, 23, 42, 0.06);
    }

    .panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      min-height: 34px;
      padding: 0 10px;
      border-bottom: 1px solid #e7edf4;
      background: linear-gradient(180deg, #fcfdff 0%, #f3f7fc 100%);
      position: relative;
    }

    .panel-header::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 3px;
      background: linear-gradient(180deg, #4f83bf 0%, #6fd2c3 100%);
      opacity: .9;
    }

    .panel-header b {
      color: #203247;
      font-size: 13px;
    }

    .panel-header span,
    .panel-header small {
      color: #61758a;
      font-size: 11px;
    }

    .facility-list-panel {
      overflow: hidden;
      background:
        linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(248,251,255,0.98) 100%),
        radial-gradient(circle at top left, rgba(42, 102, 157, 0.06), transparent 35%);
    }

    .facility-search {
      padding: 8px 10px 6px;
      border-bottom: 1px solid #e7edf4;
    }

    .facility-search input {
      width: 100%;
      height: 30px;
      border: 1px solid #d7e1ee;
      border-radius: 6px;
      background: linear-gradient(180deg, #ffffff 0%, #f8fbfe 100%);
      padding: 0 8px;
      font: inherit;
      box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.03);
    }

    .facility-filters {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 110px 96px;
      gap: 5px;
      padding: 0 10px 8px;
      border-bottom: 1px solid #e7edf4;
    }

    .facility-filters select {
      width: 100%;
      height: 30px;
      border: 1px solid #d7e1ee;
      border-radius: 6px;
      background: linear-gradient(180deg, #ffffff 0%, #f8fbfe 100%);
      padding: 0 6px;
      font: inherit;
      font-size: 11px;
      color: #203247;
      box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.03);
    }

    .directory-caption {
      padding: 0 10px 8px;
      color: #5d7390;
      font-size: 11px;
      border-bottom: 1px solid #e7edf4;
      background: linear-gradient(180deg, rgba(244, 248, 252, 0.9) 0%, rgba(250, 252, 255, 0.9) 100%);
    }

    .facility-list {
      display: grid;
      gap: 6px;
      padding: 8px;
      max-height: calc(100vh - 240px);
      overflow: auto;
      background: linear-gradient(180deg, rgba(248, 251, 255, 0.65) 0%, rgba(244, 248, 252, 0.35) 100%);
    }

    .facility-row {
      width: 100%;
      display: grid;
      gap: 7px;
      padding: 10px 11px;
      border: 1px solid #e4ebf4;
      border-radius: 10px;
      background: linear-gradient(180deg, #ffffff 0%, #f9fbfe 100%);
      text-align: left;
      cursor: pointer;
      overflow: hidden;
      transition: background .15s ease, transform .15s ease, box-shadow .15s ease, border-color .15s ease;
    }

    .facility-row:hover {
      border-color: #c8d8eb;
      background: linear-gradient(180deg, #ffffff 0%, #f4f9ff 100%);
      transform: translateY(-1px);
      box-shadow: 0 10px 20px rgba(36, 91, 143, 0.08);
    }

    .facility-row.active {
      border-color: #8ddfce;
      background:
        linear-gradient(180deg, #f6fffd 0%, #eefcf8 100%),
        linear-gradient(90deg, rgba(111, 210, 195, 0.06), transparent);
      box-shadow: inset 3px 0 0 #6fd2c3, 0 12px 24px rgba(58, 145, 132, 0.12);
    }

    .facility-row:focus-visible {
      outline: 2px solid rgba(36, 91, 143, 0.35);
      outline-offset: 2px;
    }

    .facility-row-top {
      display: grid;
      grid-template-columns: 20px minmax(0, 1fr) auto;
      gap: 8px;
      align-items: start;
    }

    .compare-toggle {
      width: 18px;
      height: 18px;
      margin: 0;
      padding: 0;
      border: 1px solid #c9d7e8;
      border-radius: 999px;
      background: linear-gradient(180deg, #ffffff 0%, #f4f8fc 100%);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: inset 0 1px 2px rgba(255,255,255,0.8);
    }

    .compare-toggle span {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: transparent;
      transition: background .15s ease, transform .15s ease;
    }

    .compare-toggle.active {
      border-color: #245b8f;
      background: linear-gradient(180deg, #ecf4ff 0%, #dcecff 100%);
      box-shadow: 0 0 0 2px rgba(36, 91, 143, 0.08);
    }

    .compare-toggle.active span {
      background: #245b8f;
      transform: scale(1.05);
    }

    .facility-row-id {
      min-width: 0;
      display: grid;
      gap: 2px;
    }

    .facility-row-id strong,
    .facility-row-id span,
    .facility-row-id small {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .facility-row-id strong {
      color: #173357;
      font-size: 13px;
      line-height: 1.2;
    }

    .facility-row-id span {
      color: #203247;
      font-size: 12px;
      font-weight: 600;
      line-height: 1.2;
    }

    .facility-row-id small,
    .facility-row-top > small {
      color: #61758a;
      font-size: 11px;
      line-height: 1.2;
    }

    .facility-row-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      min-width: 0;
      padding-left: 28px;
    }

    .facility-row-meta span {
      display: inline-flex;
      align-items: center;
      min-height: 18px;
      border: 1px solid #dde7f2;
      border-radius: 999px;
      background: linear-gradient(180deg, #fbfdff 0%, #f1f6fb 100%);
      color: #526477;
      padding: 0 6px;
      font-size: 10px;
      font-weight: 600;
    }

    .facility-row.active .facility-row-meta span {
      border-color: #c9ede5;
      background: linear-gradient(180deg, #f8fffd 0%, #eefcf7 100%);
      color: #16524f;
    }

    .workspace-tabs button {
      height: 24px;
      border: 1px solid #d7e1ee;
      border-radius: 5px;
      background: #fff;
      color: #203247;
      padding: 0 7px;
      font: inherit;
      cursor: pointer;
      font-size: 11px;
    }

    .workspace-tabs button:hover {
      border-color: #b8c8da;
      background: #f8fbff;
    }

    .workspace-panel {
      display: grid;
      gap: 8px;
      min-width: 0;
    }

    .workspace-header {
      display: grid;
      gap: 8px;
      padding: 12px;
      background:
        radial-gradient(circle at top right, rgba(111, 210, 195, 0.22), transparent 28%),
        radial-gradient(circle at top left, rgba(42, 102, 157, 0.08), transparent 30%),
        linear-gradient(180deg, #ffffff 0%, #f5fbff 100%);
      border-radius: 8px 8px 0 0;
    }

    .workspace-header-top {
      display: flex;
      justify-content: space-between;
      align-items: start;
      gap: 8px;
    }

    .workspace-title {
      min-width: 0;
      display: grid;
      gap: 4px;
    }

    .workspace-title strong {
      color: #18283a;
      font-size: 24px;
      line-height: 1.1;
    }

    .workspace-title span,
    .workspace-title small,
    .workspace-status small {
      color: #61758a;
      font-size: 11px;
    }

    .workspace-status {
      display: grid;
      gap: 4px;
      justify-items: end;
      text-align: right;
    }

    .status-pill-row {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      justify-content: flex-end;
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      min-height: 22px;
      border: 1px solid #d6e0ec;
      border-radius: 999px;
      background: linear-gradient(180deg, #fbfdff 0%, #f3f8fc 100%);
      color: #526477;
      padding: 0 8px;
      font-size: 10px;
      font-weight: 700;
    }

    .status-pill.good {
      border-color: #b7e3d8;
      background: #f0fdf8;
      color: #16624a;
    }

    .status-pill.warn {
      border-color: #f2d59a;
      background: #fff9eb;
      color: #8a5a00;
    }

    .workspace-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .workspace-tabs button {
      height: 28px;
      border: 1px solid #d4e0ec;
      border-radius: 7px;
      background: linear-gradient(180deg, #ffffff 0%, #f3f7fb 100%);
      color: #203247;
      padding: 0 10px;
      font: inherit;
      cursor: pointer;
      font-size: 11px;
      font-weight: 600;
      transition: border-color .15s ease, background .15s ease, transform .15s ease, box-shadow .15s ease;
    }

    .workspace-tabs button:hover {
      border-color: #b8c8da;
      background: #f8fbff;
      transform: translateY(-1px);
    }

    .workspace-tabs button.active {
      border-color: #7adbc9;
      background: linear-gradient(180deg, #effdfa 0%, #e4faf3 100%);
      color: #114545;
      box-shadow: 0 10px 18px rgba(58, 145, 132, 0.15);
    }

    .workspace-title-main {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
    }

    .workspace-context {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      color: #61758a;
      font-size: 11px;
      line-height: 1.35;
    }

    .workspace-context span {
      min-width: 0;
      white-space: nowrap;
    }

    .workspace-subtitle {
      color: #61758a;
      font-size: 11px;
      line-height: 1.4;
    }

    .workspace-inline-summary {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 6px;
    }

    .workspace-inline-chip {
      min-width: 0;
      min-height: 54px;
      border: 1px solid #e1eaf4;
      border-radius: 8px;
      background: linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(244,248,252,0.96) 100%);
      padding: 8px 10px;
      display: grid;
      gap: 2px;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.8);
    }

    .workspace-inline-chip span,
    .workspace-inline-chip small {
      color: #61758a;
      font-size: 10px;
      line-height: 1.25;
    }

    .workspace-inline-chip strong {
      color: #203247;
      font-size: 17px;
      line-height: 1;
    }

    .workspace-inline-chip:nth-child(1) {
      background: linear-gradient(180deg, rgba(242, 248, 255, 0.98) 0%, rgba(233, 244, 255, 0.98) 100%);
      border-color: #d4e3f4;
    }

    .workspace-inline-chip:nth-child(2) {
      background: linear-gradient(180deg, rgba(246, 252, 255, 0.98) 0%, rgba(236, 247, 255, 0.98) 100%);
      border-color: #d6e8f7;
    }

    .workspace-inline-chip:nth-child(3) {
      background: linear-gradient(180deg, rgba(244, 253, 250, 0.98) 0%, rgba(233, 249, 244, 0.98) 100%);
      border-color: #d2e9df;
    }

    .workspace-inline-chip:nth-child(4) {
      background: linear-gradient(180deg, rgba(241, 255, 250, 0.98) 0%, rgba(229, 250, 242, 0.98) 100%);
      border-color: #caecd9;
    }

    .workspace-inline-chip:nth-child(5) {
      background: linear-gradient(180deg, rgba(247, 245, 255, 0.98) 0%, rgba(238, 235, 255, 0.98) 100%);
      border-color: #ddd6f7;
    }

    .workspace-hero-grid {
      display: grid;
      grid-template-columns: 1.45fr 1fr;
      gap: 8px;
      align-items: start;
    }

    .workspace-hero-note {
      min-width: 0;
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
      padding: 10px;
      display: grid;
      gap: 6px;
    }

    .workspace-hero-note strong {
      color: #203247;
      font-size: 13px;
    }

    .workspace-hero-note span,
    .workspace-hero-note small {
      color: #61758a;
      font-size: 11px;
      line-height: 1.35;
    }

    .workspace-overline {
      display: inline-flex;
      align-items: center;
      min-height: 20px;
      padding: 0 8px;
      border: 1px solid #d7e1ee;
      border-radius: 999px;
      background: linear-gradient(180deg, #fbfdff 0%, #f4f8fc 100%);
      color: #526477;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: .04em;
      text-transform: uppercase;
      width: fit-content;
    }

    .workspace-hero-metrics {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }

    .workspace-hero-metric {
      min-width: 0;
      border: 1px solid #e7edf4;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #f9fbfe 100%);
      padding: 10px;
      display: grid;
      gap: 3px;
    }

    .workspace-hero-metric span,
    .workspace-hero-metric small {
      color: #61758a;
      font-size: 11px;
    }

    .workspace-hero-metric strong {
      color: #18283a;
      font-size: 22px;
      line-height: 1;
    }

    .workspace-summary-grid {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 6px;
      padding: 0 12px 12px;
    }

    .summary-tile,
    .definition-card,
    .program-card {
      min-width: 0;
      border: 1px solid #e1eaf4;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #f6faff 100%);
      padding: 9px 10px;
    }

    .definition-form {
      display: grid;
      gap: 6px;
      padding: 0 12px 12px;
    }

    .definition-form-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 6px;
      align-items: end;
    }

    .field-stack {
      display: grid;
      gap: 3px;
      min-width: 0;
    }

    .field-stack label,
    .field-stack small {
      color: #61758a;
      font-size: 11px;
    }

    .field-stack select {
      width: 100%;
      height: 30px;
      border: 1px solid #d7e1ee;
      border-radius: 6px;
      background: linear-gradient(180deg, #ffffff 0%, #f8fbfe 100%);
      padding: 0 8px;
      font: inherit;
      color: #203247;
    }

    .field-stack input {
      width: 100%;
      height: 30px;
      border: 1px solid #d7e1ee;
      border-radius: 6px;
      background: linear-gradient(180deg, #ffffff 0%, #f8fbfe 100%);
      padding: 0 8px;
      font: inherit;
      color: #203247;
    }

    .field-stack select:disabled {
      background: #f6f8fb;
      color: #61758a;
      cursor: not-allowed;
    }

    .definition-form-row button {
      height: 30px;
      border: 1px solid #245b8f;
      border-radius: 6px;
      background: linear-gradient(180deg, #2a669d 0%, #245b8f 100%);
      color: #fff;
      padding: 0 10px;
      font: inherit;
      font-size: 11px;
      cursor: pointer;
    }

    .definition-form-row button:disabled {
      opacity: .55;
      cursor: not-allowed;
    }

    .summary-tile {
      display: grid;
      gap: 3px;
      padding: 8px 10px;
      min-height: 64px;
    }

    .summary-tile span,
    .summary-tile small,
    .definition-card span,
    .definition-card small,
    .program-card span,
    .program-card small,
    .section-list span {
      color: #61758a;
      font-size: 11px;
    }

    .summary-tile strong,
    .definition-card strong,
    .program-card strong,
    .section-list strong {
      color: #203247;
      font-size: 13px;
    }

    .summary-tile-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .summary-tile-value {
      display: flex;
      align-items: baseline;
      gap: 6px;
      min-width: 0;
    }

    .summary-tile-value strong {
      font-size: 19px;
      line-height: 1;
    }

    .summary-tile-value small {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .company-grid-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-bottom: 1px solid #e7edf4;
      color: #61758a;
      font-size: 11px;
    }

    .compare-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      align-items: center;
    }

    .compare-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-height: 22px;
      border: 1px solid #d7e1ee;
      border-radius: 999px;
      padding: 0 7px;
      background: linear-gradient(180deg, #fbfdff 0%, #f4f8fc 100%);
      color: #203247;
      font-size: 10px;
      font-weight: 700;
    }

    .compare-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
      padding: 8px;
    }

    .compare-card {
      min-width: 0;
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: linear-gradient(180deg, #fbfdff 0%, #f7fbff 100%);
      padding: 10px;
      display: grid;
      gap: 6px;
    }

    .compare-card.selected {
      border-color: #6fd2c3;
      background: #f0fcfa;
      box-shadow: inset 3px 0 0 #6fd2c3;
    }

    .compare-card-header {
      display: grid;
      gap: 2px;
    }

    .compare-card-header strong {
      color: #203247;
      font-size: 13px;
      line-height: 1.2;
    }

    .compare-card-header span,
    .compare-card-header small,
    .compare-metric span,
    .compare-metric small {
      color: #61758a;
      font-size: 11px;
    }

    .compare-metrics {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }

    .compare-metric {
      min-width: 0;
      border: 1px solid #e7edf4;
      border-radius: 6px;
      background: linear-gradient(180deg, #ffffff 0%, #f8fbfe 100%);
      padding: 6px 7px;
      display: grid;
      gap: 2px;
    }

    .compare-metric strong {
      color: #203247;
      font-size: 13px;
      line-height: 1.1;
    }

    .company-overview-grid,
    .overview-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 6px;
      padding: 0 12px 12px;
    }

    .overview-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .boolean-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      min-height: 30px;
    }

    .boolean-row label {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #203247;
      font-size: 11px;
      font-weight: 600;
    }

    .boolean-row input {
      width: 14px;
      height: 14px;
      margin: 0;
    }

    .section-table {
      display: grid;
      gap: 0;
    }

    .section-table-row {
      display: grid;
      grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1fr) auto;
      gap: 8px;
      align-items: center;
      padding: 7px 0;
      border-bottom: 1px solid #e7edf4;
    }

    .section-table-row.compact {
      grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);
    }

    .section-table-row strong,
    .section-table-row span,
    .section-table-row small {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .section-table-row small {
      color: #61758a;
      font-size: 11px;
    }

    .workspace-section {
      padding: 0 12px 12px;
    }

    .workspace-section-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }

    .definition-sections {
      display: grid;
      gap: 8px;
      padding: 0 12px 12px;
    }

    .definition-section-card {
      border: 1px solid #e1eaf4;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #f7fbff 100%);
      padding: 10px;
      display: grid;
      gap: 8px;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.85);
    }

    .section-card-head {
      display: flex;
      justify-content: space-between;
      align-items: end;
      gap: 8px;
      border-bottom: 1px solid #edf2f7;
      padding-bottom: 8px;
    }

    .section-card-head strong {
      color: #203247;
      font-size: 13px;
    }

    .section-card-head small {
      color: #61758a;
      font-size: 11px;
      text-align: right;
    }

    .field-grid {
      display: grid;
      gap: 8px;
    }

    .field-grid.two {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .field-grid.three {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .stacked-action-bar {
      border-top: 1px solid #e7edf4;
      padding-top: 8px;
    }

    .section-intro {
      padding: 8px 12px 10px;
      color: #5f7490;
      font-size: 11px;
      line-height: 1.4;
      border-bottom: 1px solid #eef2f7;
      margin-bottom: 10px;
      background: linear-gradient(180deg, rgba(244, 248, 252, 0.92) 0%, rgba(251, 253, 255, 0.92) 100%);
    }

    .review-actions {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      padding: 0 12px 12px;
    }

    .review-actions button {
      height: 28px;
      border: 1px solid #d7e1ee;
      border-radius: 6px;
      background: linear-gradient(180deg, #ffffff 0%, #f4f8fc 100%);
      color: #203247;
      padding: 0 10px;
      font: inherit;
      font-size: 11px;
      cursor: pointer;
    }

    .review-actions button.primary {
      border-color: #245b8f;
      background: linear-gradient(180deg, #2a669d 0%, #245b8f 100%);
      color: #fff;
    }

    .readiness-list {
      display: grid;
      gap: 4px;
      padding: 0 12px 12px;
    }

    .readiness-item {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 8px;
      align-items: center;
      border-bottom: 1px solid #e7edf4;
      padding-bottom: 6px;
    }

    .definition-card,
    .program-card {
      display: grid;
      gap: 4px;
    }

    .program-card em {
      color: #124240;
      font-style: normal;
      font-size: 11px;
      font-weight: 700;
    }

    .section-list {
      display: grid;
      gap: 6px;
    }

    .section-list div {
      display: grid;
      gap: 3px;
      border: 1px solid #e4ebf4;
      border-left-width: 4px;
      border-radius: 8px;
      padding: 9px 10px;
      background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.82);
    }

    .section-list div:nth-child(1) {
      border-left-color: #4f83bf;
      background: linear-gradient(180deg, #ffffff 0%, #f3f8ff 100%);
    }

    .section-list div:nth-child(2) {
      border-left-color: #46a39f;
      background: linear-gradient(180deg, #ffffff 0%, #f1fbfa 100%);
    }

    .section-list div:nth-child(3) {
      border-left-color: #c7893f;
      background: linear-gradient(180deg, #ffffff 0%, #fff8f0 100%);
    }

    .section-list div:nth-child(4) {
      border-left-color: #7b69c6;
      background: linear-gradient(180deg, #ffffff 0%, #f5f2ff 100%);
    }

    .empty-state {
      padding: 20px 12px;
      color: #61758a;
      font-size: 11px;
      border: 1px dashed #d6e0eb;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #f7faff 100%);
    }

    @media (max-width: 900px) {
      .shell-toolbar,
      .facility-layout,
      .compare-grid,
      .workspace-hero-grid,
      .shell-summary-band,
      .workspace-inline-summary,
      .company-overview-grid,
      .overview-grid,
      .workspace-summary-grid,
      .field-grid.two,
      .field-grid.three,
      .workspace-section-grid {
        grid-template-columns: 1fr;
      }

      .facility-list {
        max-height: none;
      }

      .workspace-header-top {
        grid-template-columns: 1fr;
      }

      .workspace-status,
      .status-pill-row {
        justify-items: start;
        justify-content: flex-start;
        text-align: left;
      }
    }
  `],
  template: `
    <section class="facility-management-shell">
      <div class="toolbar shell-toolbar">
        <div class="shell-title">
          <strong>Facility Management</strong>
          <small>Flat facility administration for Company -> Facility -> Program. Select a site once, then configure definition, programs, intake, compliance, and lifecycle without extra hierarchy.</small>
        </div>
        <div class="shell-summary-band">
          <article class="shell-summary-chip">
            <span>Facilities</span>
            <strong>{{ facilities.length }}</strong>
            <small>{{ draftFacilitiesCount() }} draft</small>
          </article>
          <article class="shell-summary-chip">
            <span>Programs</span>
            <strong>{{ companyProgramsCount() }}</strong>
            <small>enabled in company</small>
          </article>
          <article class="shell-summary-chip">
            <span>Urgent work</span>
            <strong>{{ urgentIssueCount() }}</strong>
            <small>{{ totalOpenIssues() }} open at selected site</small>
          </article>
          <article class="shell-summary-chip">
            <span>Capacity</span>
            <strong>{{ utilizationPercent() }}%</strong>
            <small>{{ activeParticipantsCount() }}/{{ currentFacility.capacity }} active</small>
          </article>
        </div>
      </div>

      <article class="panel-card" *ngIf="selectedCompareFacilities().length > 0">
        <header class="panel-header">
          <b>Compare Facilities</b>
          <span>{{ filteredFacilities().length }} visible facilities · {{ selectedCompareFacilities().length }} selected for compare</span>
        </header>
        <div class="company-grid-toolbar">
          <span>Select up to three facilities from the left directory to compare pressure, readiness, and operating posture here.</span>
          <div class="compare-bar">
            <span class="compare-chip" *ngFor="let facility of selectedCompareFacilities()">{{ facility.code }} · {{ utilizationPercent(facility.id) }}%</span>
          </div>
        </div>
        <div class="compare-grid">
          <article
            class="compare-card"
            *ngFor="let facility of selectedCompareFacilities()"
            [class.selected]="facility.id === currentFacility.id"
          >
            <div class="compare-card-header">
              <strong>{{ facility.name }}</strong>
              <span>{{ facility.code }} · {{ facilityTypeLabel(facility.facilityType) }}</span>
              <small>{{ organizationName(facility.organizationId) }}</small>
            </div>
            <div class="compare-metrics">
              <div class="compare-metric">
                <span>Programs</span>
                <strong>{{ facility.enabledFacilityProgramIds.length }}</strong>
                <small>enabled</small>
              </div>
              <div class="compare-metric">
                <span>Capacity</span>
                <strong>{{ utilizationPercent(facility.id) }}%</strong>
                <small>{{ activeParticipantsCount(facility.id) }}/{{ facility.capacity }} active</small>
              </div>
              <div class="compare-metric">
                <span>Urgent</span>
                <strong>{{ urgentIssueCount(facility.id) }}</strong>
                <small>open high-risk items</small>
              </div>
              <div class="compare-metric">
                <span>Lifecycle</span>
                <strong>{{ facility.lifecycleStatus | titlecase }}</strong>
                <small>{{ facility.id === currentFacility.id ? 'current workspace' : 'compare only' }}</small>
              </div>
            </div>
          </article>
        </div>
      </article>

      <div class="facility-layout">
        <article class="panel-card facility-list-panel">
          <header class="panel-header">
            <b>Facilities</b>
            <span>Single directory</span>
          </header>

          <div class="facility-search">
            <input [(ngModel)]="searchText" placeholder="Search facility, code, type, region..." />
          </div>

          <div class="facility-filters">
            <select [(ngModel)]="organizationFilter">
              <option value="">All orgs</option>
              <option *ngFor="let organization of organizations" [ngValue]="organization.id">{{ organization.dbaName || organization.legalName }}</option>
            </select>
            <select [(ngModel)]="facilityTypeFilter">
              <option value="">All types</option>
              <option *ngFor="let option of facilityTypeOptions" [ngValue]="option.code">{{ option.label }}</option>
            </select>
            <select [(ngModel)]="lifecycleFilter">
              <option value="">All status</option>
              <option value="draft">Draft</option>
              <option value="approved">Approved</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
          <div class="directory-caption">Select a facility to work in its configuration space. Use the compare toggles only when you want side-by-side comparison.</div>

          <div class="facility-list">
            <div
              *ngFor="let facility of filteredFacilities()"
              class="facility-row"
              role="button"
              tabindex="0"
              [class.active]="facility.id === currentFacility.id"
              (click)="selectFacility(facility.id)"
              (keydown.enter)="selectFacility(facility.id)"
              (keydown.space)="selectFacility(facility.id); $event.preventDefault()"
            >
              <div class="facility-row-top">
                <button
                  class="compare-toggle"
                  type="button"
                  [class.active]="isCompared(facility.id)"
                  [attr.aria-pressed]="isCompared(facility.id)"
                  [title]="isCompared(facility.id) ? 'Remove from compare' : 'Add to compare'"
                  (click)="toggleCompare(facility.id, $event)"
                ><span></span></button>
                <div class="facility-row-id">
                  <strong>{{ facility.name }}</strong>
                  <span>{{ facility.code }} · {{ facilityTypeLabel(facility.facilityType) }}</span>
                  <small>{{ organizationName(facility.organizationId) }} · {{ facility.enabledFacilityProgramIds.length }} programs · {{ urgentIssueCount(facility.id) }} urgent</small>
                </div>
                <small>{{ utilizationPercent(facility.id) }}%</small>
              </div>
              <div class="facility-row-meta">
                <span>{{ facility.lifecycleStatus | titlecase }}</span>
                <span>{{ facility.regionTags[0] || 'No region tag' }}</span>
                <span>{{ activeParticipantsCount(facility.id) }}/{{ facility.capacity }} active</span>
              </div>

            </div>

            <div *ngIf="filteredFacilities().length === 0" class="empty-state">
              No facilities match the current search.
            </div>
          </div>
        </article>

        <section class="workspace-panel">
          <article class="panel-card">
            <div class="workspace-header">
              <div class="workspace-header-top">
                <div class="workspace-title">
                  <span class="workspace-overline">Facility Workspace</span>
                  <div class="workspace-title-main">
                    <strong>{{ currentFacility.name }}</strong>
                    <span class="status-pill">{{ facilityTypeLabel(currentFacility.facilityType) }}</span>
                  </div>
                  <div class="workspace-context">
                    <span>{{ currentFacility.code }}</span>
                    <span>{{ organizationName(currentFacility.organizationId) }}</span>
                    <span>{{ activeProgramWorkspaceLabel() }}</span>
                  </div>
                  <small class="workspace-subtitle">{{ currentFacility.address || currentFacility.serviceAreaDescription || 'Facility definition is maintained at site level.' }}</small>
                </div>

                <div class="workspace-status">
                  <div class="status-pill-row">
                    <span class="status-pill">{{ currentFacility.timeZone }}</span>
                    <span class="status-pill">{{ currentFacility.lifecycleStatus | titlecase }}</span>
                    <span class="status-pill">{{ currentFacility.regionTags.join(' · ') }}</span>
                    <span class="status-pill" [class.good]="isIntakeReady()" [class.warn]="!isIntakeReady()">{{ intakeConfiguration?.moduleStatus || 'draft' }} intake</span>
                  </div>
                  <small>{{ access.allowed ? currentFacilityExceptionSummary() : access.denialReason }}</small>
                </div>
              </div>

              <div class="workspace-tabs">
                <button type="button" [class.active]="activeView === 'overview'" (click)="viewChange.emit('overview')">Overview</button>
                <button type="button" [class.active]="activeView === 'definition'" (click)="viewChange.emit('definition')">Setup</button>
                <button type="button" [class.active]="activeView === 'programs'" (click)="viewChange.emit('programs')">Programs</button>
                <button type="button" [class.active]="activeView === 'intake'" (click)="viewChange.emit('intake')">Intake Config</button>
                <button type="button" [class.active]="activeView === 'compliance'" (click)="viewChange.emit('compliance')">Compliance</button>
                <button type="button" [class.active]="activeView === 'review'" (click)="viewChange.emit('review')">Review</button>
              </div>

              <div class="workspace-inline-summary">
                <article class="workspace-inline-chip">
                  <span>Programs</span>
                  <strong>{{ programs.length }}</strong>
                  <small>{{ activePacks() }} capability packs</small>
                </article>
                <article class="workspace-inline-chip">
                  <span>Participants</span>
                  <strong>{{ activeParticipantsCount() }}</strong>
                  <small>{{ utilizationPercent() }}% utilization</small>
                </article>
                <article class="workspace-inline-chip">
                  <span>Template</span>
                  <strong>{{ templateSetup?.status || 'draft' }}</strong>
                  <small>{{ templateSetup?.selectedTemplateId || currentFacility.templateInstallationId }}</small>
                </article>
                <article class="workspace-inline-chip">
                  <span>Intake</span>
                  <strong>{{ intakeConfiguration?.moduleStatus || 'draft' }}</strong>
                  <small>governed configuration</small>
                </article>
                <article class="workspace-inline-chip">
                  <span>Lifecycle</span>
                  <strong>{{ currentFacility.lifecycleStatus | titlecase }}</strong>
                  <small>{{ access.allowed ? 'Scoped and audited' : 'Restricted access' }}</small>
                </article>
              </div>
            </div>
          </article>

          <article class="panel-card workspace-section" *ngIf="activeView === 'overview'">
            <header class="panel-header">
              <b>Facility Overview</b>
              <span>Operational summary and setup posture</span>
            </header>
            <div class="section-intro">This view is for quick operational understanding: ownership, hours, service capability, governed configuration state, and exception pressure before you move into detailed edits.</div>
            <div class="overview-grid">
              <div class="definition-card">
                <span>Owning organization</span>
                <strong>{{ organizationName(currentFacility.organizationId) }}</strong>
                <small>Administrative association, not a navigation parent</small>
              </div>
              <div class="definition-card">
                <span>Hours and capacity</span>
                <strong>{{ currentFacility.operatingHours || 'Not defined' }}</strong>
                <small>{{ currentFacility.capacity }} capacity · {{ activeParticipantsCount() }} active participants</small>
              </div>
              <div class="definition-card">
                <span>Capabilities</span>
                <strong>{{ currentFacility.transportationEnabled ? 'Transportation' : 'No transport' }} · {{ currentFacility.medicationEnabled ? 'Medication' : 'No medication' }}</strong>
                <small>{{ currentFacility.localContactName || 'No local contact' }}{{ currentFacility.localContactPhone ? ' · ' + currentFacility.localContactPhone : '' }}</small>
              </div>
              <div class="definition-card">
                <span>Programs and service lines</span>
                <strong>{{ programs.length }} enabled programs</strong>
                <small>{{ programBaseline().required.join(', ') || 'No required baseline' }}</small>
              </div>
              <div class="definition-card">
                <span>Configuration state</span>
                <strong>{{ templateSetup?.status || 'draft' }} template · {{ intakeConfiguration?.moduleStatus || 'draft' }} intake</strong>
                <small>Company template with facility-scoped variation</small>
              </div>
              <div class="definition-card">
                <span>Exceptions</span>
                <strong>{{ urgentIssueCount() }} urgent · {{ totalOpenIssues() }} open</strong>
                <small>Compare readiness, pressure, and outstanding blockers before activation</small>
              </div>
            </div>
          </article>

          <article class="panel-card workspace-section" *ngIf="activeView === 'definition'">
            <header class="panel-header">
              <b>Facility Definition</b>
              <span>Identity and operating model</span>
            </header>
            <div class="section-intro">Define the site once and keep it tight: facility type, owning organization, location/service area, contact ownership, compliance identifiers, and operational capabilities. This page should feel administrative, not clinical.</div>
            <div class="definition-sections">
              <section class="definition-section-card">
                <div class="section-card-head">
                  <strong>Identity and ownership</strong>
                  <small>Facility type governs template eligibility, program baseline, and intake behavior.</small>
                </div>
                <div class="definition-form-row">
                  <div class="field-stack">
                    <label for="facilityType">Facility Type</label>
                    <select id="facilityType" [(ngModel)]="draftFacilityType" [disabled]="isFacilityTypeLocked()">
                      <option *ngFor="let option of facilityTypeOptions" [ngValue]="option.code">{{ option.label }}</option>
                    </select>
                    <small>{{ isFacilityTypeLocked() ? 'Locked after initial draft confirmation. Any later change needs controlled migration.' : 'Choose once while the facility is still a first-time draft.' }}</small>
                  </div>
                  <button type="button" (click)="saveFacilityType()" [disabled]="!canSaveFacilityType()">{{ isFacilityTypeLocked() ? 'Locked' : 'Save Type' }}</button>
                </div>
                <div class="field-grid two">
                  <div class="field-stack">
                    <label for="organizationId">Owning Organization</label>
                    <select id="organizationId" [(ngModel)]="draftOrganizationId">
                      <option *ngFor="let organization of organizations" [ngValue]="organization.id">{{ organization.dbaName || organization.legalName }}</option>
                    </select>
                  </div>
                  <div class="field-stack">
                    <label for="primaryAdministrator">Primary Administrator</label>
                    <input id="primaryAdministrator" [(ngModel)]="draftPrimaryAdministrator" />
                  </div>
                  <div class="field-stack">
                    <label for="localContactName">Local Contact</label>
                    <input id="localContactName" [(ngModel)]="draftLocalContactName" />
                  </div>
                  <div class="field-stack">
                    <label for="localContactPhone">Local Contact Phone</label>
                    <input id="localContactPhone" [(ngModel)]="draftLocalContactPhone" />
                  </div>
                </div>
              </section>

              <section class="definition-section-card">
                <div class="section-card-head">
                  <strong>Location and operating model</strong>
                  <small>Use building address for site-based facilities and service area for home/community models.</small>
                </div>
                <div class="field-grid three">
                  <div class="field-stack">
                    <label for="timeZone">Time Zone</label>
                    <input id="timeZone" [(ngModel)]="draftTimeZone" />
                  </div>
                  <div class="field-stack">
                    <label for="capacity">Capacity</label>
                    <input id="capacity" type="number" [(ngModel)]="draftCapacity" />
                  </div>
                  <div class="field-stack">
                    <label for="goLiveDate">Go-Live Date</label>
                    <input id="goLiveDate" [(ngModel)]="draftGoLiveDate" placeholder="YYYY-MM-DD" />
                  </div>
                  <div class="field-stack">
                    <label for="operatingHours">Operating Hours</label>
                    <input id="operatingHours" [(ngModel)]="draftOperatingHours" placeholder="Mon-Fri 08:00-17:00" />
                  </div>
                  <div class="field-stack">
                    <label for="address">Building Address</label>
                    <input id="address" [(ngModel)]="draftAddress" />
                  </div>
                  <div class="field-stack">
                    <label for="serviceAreaDescription">Service Area</label>
                    <input id="serviceAreaDescription" [(ngModel)]="draftServiceAreaDescription" />
                  </div>
                  <div class="field-stack">
                    <label for="regionTags">Region Tags</label>
                    <input id="regionTags" [(ngModel)]="draftRegionTags" placeholder="Comma separated" />
                  </div>
                </div>
              </section>

              <section class="definition-section-card">
                <div class="section-card-head">
                  <strong>Capabilities and compliance</strong>
                  <small>Optional identifiers stay separate from day-to-day operations but are still part of readiness.</small>
                </div>
                <div class="field-grid three">
                  <div class="field-stack">
                    <label for="licenseNumber">License Number</label>
                    <input id="licenseNumber" [(ngModel)]="draftLicenseNumber" />
                  </div>
                  <div class="field-stack">
                    <label for="medicaidProviderId">Medicaid Provider ID</label>
                    <input id="medicaidProviderId" [(ngModel)]="draftMedicaidProviderId" />
                  </div>
                  <div class="field-stack">
                    <label for="npi">NPI</label>
                    <input id="npi" [(ngModel)]="draftNpi" />
                  </div>
                  <div class="field-stack">
                    <label for="accreditation">Accreditation</label>
                    <input id="accreditation" [(ngModel)]="draftAccreditation" />
                  </div>
                  <div class="field-stack">
                    <label>Operational Capabilities</label>
                    <div class="boolean-row">
                      <label><input type="checkbox" [(ngModel)]="draftTransportationEnabled" /> Transportation</label>
                      <label><input type="checkbox" [(ngModel)]="draftMedicationEnabled" /> Medication</label>
                    </div>
                  </div>
                </div>
              </section>

              <div class="definition-form-row stacked-action-bar">
                <div class="field-stack">
                  <small>Draft save remains permissive. Review and activation apply stricter validation for organization, address or service area, program baseline, and governed configuration state.</small>
                </div>
                <button type="button" (click)="saveDefinition()" [disabled]="!canSaveDefinition()">Save Definition</button>
              </div>
            </div>
          </article>

          <article class="panel-card workspace-section" *ngIf="activeView === 'programs'">
            <header class="panel-header">
              <b>Programs and Services</b>
              <span>{{ programs.length }} enabled programs · {{ programBaseline().required.length }} required by current facility type</span>
            </header>
            <div class="section-intro">Programs are the enabled operating tracks inside this facility. The facility type determines the expected baseline, while each program carries its own packs, capacity posture, and template lineage.</div>
            <div class="definition-card" style="margin-bottom: 6px;">
              <strong>Facility baseline</strong>
              <span>{{ facilityTypeLabel(currentFacility.facilityType) }} · organization {{ organizationName(currentFacility.organizationId) }}</span>
              <small>Required: {{ programBaseline().required.join(', ') || 'None' }}</small>
              <small>Optional: {{ programBaseline().optional.join(', ') || 'None' }}</small>
            </div>
            <div class="section-table">
              <div class="section-table-row compact" *ngFor="let program of programs">
                <div class="field-stack">
                  <strong>{{ program.name }}</strong>
                  <small>{{ program.programType }} · {{ program.edition | titlecase }}</small>
                </div>
                <small>{{ program.capabilityPacks.join(', ') }}</small>
                <small>{{ program.capacity }} capacity</small>
                <small>{{ templateSetup?.selectedTemplateId || currentFacility.templateInstallationId }}</small>
              </div>
            </div>
          </article>

          <article class="panel-card workspace-section" *ngIf="activeView === 'intake'">
            <header class="panel-header">
              <b>Intake Configuration Summary</b>
              <span>Use the intake configuration bench below to define behavior</span>
            </header>
            <div class="section-intro">This summary is the bridge between facility administration and runtime intake operations. The detailed editor below is where referral sources, evidence gates, movement rules, and publish readiness are governed.</div>
            <div class="section-list">
              <div *ngFor="let item of effectiveSummary()">
                <strong>{{ item.title }}</strong>
                <span>{{ item.detail }}</span>
              </div>
            </div>
          </article>

          <article class="panel-card workspace-section" *ngIf="activeView === 'compliance'">
            <header class="panel-header">
              <b>Compliance and Regulatory</b>
              <span>Optional licensing and credential master data</span>
            </header>
            <div class="section-intro">Keep the compliance master data isolated here so administrators can maintain identifiers and readiness without cluttering the operational workspace.</div>
            <div class="workspace-section-grid">
              <div class="definition-card">
                <span>License number</span>
                <strong>{{ currentFacility.licenseNumber || 'Not provided' }}</strong>
              </div>
              <div class="definition-card">
                <span>Medicaid provider ID</span>
                <strong>{{ currentFacility.medicaidProviderId || 'Not provided' }}</strong>
              </div>
              <div class="definition-card">
                <span>NPI</span>
                <strong>{{ currentFacility.npi || 'Not provided' }}</strong>
              </div>
              <div class="definition-card">
                <span>Accreditation</span>
                <strong>{{ currentFacility.accreditation || 'Not provided' }}</strong>
              </div>
              <div class="definition-card">
                <span>Primary administrator</span>
                <strong>{{ currentFacility.primaryAdministrator || 'Not assigned' }}</strong>
              </div>
              <div class="definition-card">
                <span>Go-live date</span>
                <strong>{{ currentFacility.goLiveDate || 'Pending activation' }}</strong>
              </div>
            </div>
          </article>

          <article class="panel-card workspace-section" *ngIf="activeView === 'review'">
            <header class="panel-header">
              <b>Review and Activation</b>
              <span>Draft -> Approved -> Active lifecycle control</span>
            </header>
            <div class="section-intro">Review is the final administrative gate. The goal is simple: confirm the identity, baseline programs, template posture, and intake readiness before a facility becomes live for operations.</div>
            <div class="workspace-section-grid">
              <div class="definition-card">
                <span>Current lifecycle</span>
                <strong>{{ currentFacility.lifecycleStatus | titlecase }}</strong>
                <small>{{ lifecycleHint() }}</small>
              </div>
              <div class="definition-card">
                <span>Facility type governance</span>
                <strong>{{ facilityTypeLabel(currentFacility.facilityType) }}</strong>
                <small>{{ isFacilityTypeLocked() ? 'Governing setting is locked.' : 'Still editable while facility remains in draft.' }}</small>
              </div>
              <div class="definition-card">
                <span>Template readiness</span>
                <strong>{{ templateSetup?.status || 'draft' }}</strong>
                <small>Template baseline should be reviewed before activation.</small>
              </div>
              <div class="definition-card">
                <span>Intake readiness</span>
                <strong>{{ intakeConfiguration?.moduleStatus || 'draft' }}</strong>
                <small>Intake baseline should be validated before activation.</small>
              </div>
            </div>
            <div class="review-actions">
              <button type="button" (click)="approveFacility.emit(currentFacility.id)" [disabled]="!canApprove()">Approve Draft</button>
              <button type="button" class="primary" (click)="activateFacility.emit(currentFacility.id)" [disabled]="!canActivate()">Activate Facility</button>
            </div>
            <div class="readiness-list">
              <div class="readiness-item" *ngFor="let item of readinessChecks()">
                <div class="field-stack">
                  <label>{{ item.label }}</label>
                  <small>{{ item.detail }}</small>
                </div>
                <span class="status-pill" [class.good]="item.ready" [class.warn]="!item.ready">{{ item.ready ? 'Ready' : 'Missing' }}</span>
              </div>
            </div>
          </article>
        </section>
      </div>
    </section>
  `,
})
export class FacilityManagementPanelComponent {
  @Input() facilities: Facility[] = [];
  @Input() organizations: Organization[] = [];
  @Input({ required: true }) currentFacility!: Facility;
  @Input() programs: FacilityProgram[] = [];
  @Input() participants: Participant[] = [];
  @Input() workItems: WorkItem[] = [];
  @Input() templateSetup?: TemplateSetupState;
  @Input() intakeConfiguration?: IntakeConfigurationState;
  @Input() facilityTypeOptions: LookupValue[] = [];
  @Input({ required: true }) access!: AccessDecision;
  @Input() activeView: FacilityWorkspaceView = 'overview';
  @Output() facilitySelect = new EventEmitter<string>();
  @Output() viewChange = new EventEmitter<FacilityWorkspaceView>();
  @Output() facilityTypeChange = new EventEmitter<{ facilityId: string; facilityType: string }>();
  @Output() definitionChange = new EventEmitter<{
    facilityId: string;
    organizationId: string;
    primaryAdministrator: string;
    address: string;
    serviceAreaDescription: string;
    regionTags: string[];
    timeZone: string;
    licenseNumber: string;
    medicaidProviderId: string;
    npi: string;
    accreditation: string;
    goLiveDate: string;
    capacity: number;
    operatingHours: string;
    localContactName: string;
    localContactPhone: string;
    transportationEnabled: boolean;
    medicationEnabled: boolean;
  }>();
  @Output() approveFacility = new EventEmitter<string>();
  @Output() activateFacility = new EventEmitter<string>();

  searchText = '';
  organizationFilter = '';
  facilityTypeFilter = '';
  lifecycleFilter = '';
  comparedFacilityIds: string[] = [];
  draftFacilityType = '';
  draftOrganizationId = '';
  draftPrimaryAdministrator = '';
  draftAddress = '';
  draftServiceAreaDescription = '';
  draftRegionTags = '';
  draftTimeZone = '';
  draftLicenseNumber = '';
  draftMedicaidProviderId = '';
  draftNpi = '';
  draftAccreditation = '';
  draftGoLiveDate = '';
  draftCapacity = 0;
  draftOperatingHours = '';
  draftLocalContactName = '';
  draftLocalContactPhone = '';
  draftTransportationEnabled = false;
  draftMedicationEnabled = false;

  ngOnChanges(): void {
    this.draftFacilityType = this.currentFacility?.facilityType ?? '';
    this.draftOrganizationId = this.currentFacility?.organizationId ?? '';
    this.draftPrimaryAdministrator = this.currentFacility?.primaryAdministrator ?? '';
    this.draftAddress = this.currentFacility?.address ?? '';
    this.draftServiceAreaDescription = this.currentFacility?.serviceAreaDescription ?? '';
    this.draftRegionTags = this.currentFacility?.regionTags?.join(', ') ?? '';
    this.draftTimeZone = this.currentFacility?.timeZone ?? '';
    this.draftLicenseNumber = this.currentFacility?.licenseNumber ?? '';
    this.draftMedicaidProviderId = this.currentFacility?.medicaidProviderId ?? '';
    this.draftNpi = this.currentFacility?.npi ?? '';
    this.draftAccreditation = this.currentFacility?.accreditation ?? '';
    this.draftGoLiveDate = this.currentFacility?.goLiveDate ?? '';
    this.draftCapacity = this.currentFacility?.capacity ?? 0;
    this.draftOperatingHours = this.currentFacility?.operatingHours ?? '';
    this.draftLocalContactName = this.currentFacility?.localContactName ?? '';
    this.draftLocalContactPhone = this.currentFacility?.localContactPhone ?? '';
    this.draftTransportationEnabled = !!this.currentFacility?.transportationEnabled;
    this.draftMedicationEnabled = !!this.currentFacility?.medicationEnabled;
  }

  filteredFacilities(): Facility[] {
    const q = this.searchText.trim().toLowerCase();
    return this.facilities.filter((facility) => {
      const matchesSearch = !q || [
        facility.code,
        facility.name,
        facility.facilityType,
        this.facilityTypeLabel(facility.facilityType),
        this.organizationName(facility.organizationId),
        facility.address ?? '',
        facility.serviceAreaDescription ?? '',
        facility.regionTags.join(' '),
      ].join(' ').toLowerCase().includes(q);
      return matchesSearch
        && (!this.organizationFilter || facility.organizationId === this.organizationFilter)
        && (!this.facilityTypeFilter || facility.facilityType === this.facilityTypeFilter)
        && (!this.lifecycleFilter || facility.lifecycleStatus === this.lifecycleFilter);
    });
  }

  isCompared(facilityId: string): boolean {
    return this.comparedFacilityIds.includes(facilityId);
  }

  toggleCompare(facilityId: string, event: Event): void {
    event.stopPropagation();
    this.comparedFacilityIds = this.comparedFacilityIds.includes(facilityId)
      ? this.comparedFacilityIds.filter((item) => item !== facilityId)
      : [...this.comparedFacilityIds, facilityId].slice(-3);
  }

  selectedCompareFacilities(): Facility[] {
    return this.facilities.filter((facility) => this.comparedFacilityIds.includes(facility.id));
  }

  selectFacility(facilityId: string): void {
    this.facilitySelect.emit(facilityId);
  }

  openView(facilityId: string, view: FacilityWorkspaceView, event: Event): void {
    event.stopPropagation();
    this.facilitySelect.emit(facilityId);
    this.viewChange.emit(view);
  }

  activePacks(): number {
    return new Set(this.programs.flatMap((program) => program.capabilityPacks)).size;
  }

  activeProgramWorkspaceLabel(): string {
    if (this.programs.length === 0) return 'No enabled program workspace';
    if (this.programs.length === 1) return this.programs[0].name;
    return `${this.programs[0].name} + ${this.programs.length - 1} more`;
  }

  isIntakeReady(): boolean {
    return this.intakeConfiguration?.moduleStatus === 'validated' || this.intakeConfiguration?.moduleStatus === 'published';
  }

  facilityTypeLabel(code: string): string {
    return this.facilityTypeOptions.find((item) => item.code === code)?.label ?? code;
  }

  canSaveFacilityType(): boolean {
    return !!this.currentFacility?.id
      && !this.isFacilityTypeLocked()
      && !!this.draftFacilityType
      && this.draftFacilityType !== this.currentFacility.facilityType
      && this.access.allowed;
  }

  isFacilityTypeLocked(): boolean {
    return (this.currentFacility?.lifecycleStatus ?? 'active') !== 'draft';
  }

  saveFacilityType(): void {
    if (!this.canSaveFacilityType()) return;
    this.facilityTypeChange.emit({ facilityId: this.currentFacility.id, facilityType: this.draftFacilityType });
  }

  canSaveDefinition(): boolean {
    const regionTags = this.draftRegionTags.split(',').map((item) => item.trim()).filter(Boolean);
    return this.access.allowed && (
      this.draftOrganizationId !== this.currentFacility.organizationId
      || this.draftPrimaryAdministrator !== (this.currentFacility.primaryAdministrator ?? '')
      || this.draftAddress !== (this.currentFacility.address ?? '')
      || this.draftServiceAreaDescription !== (this.currentFacility.serviceAreaDescription ?? '')
      || this.draftTimeZone !== this.currentFacility.timeZone
      || this.draftCapacity !== this.currentFacility.capacity
      || this.draftLicenseNumber !== (this.currentFacility.licenseNumber ?? '')
      || this.draftMedicaidProviderId !== (this.currentFacility.medicaidProviderId ?? '')
      || this.draftNpi !== (this.currentFacility.npi ?? '')
      || this.draftAccreditation !== (this.currentFacility.accreditation ?? '')
      || this.draftGoLiveDate !== (this.currentFacility.goLiveDate ?? '')
      || this.draftOperatingHours !== (this.currentFacility.operatingHours ?? '')
      || this.draftLocalContactName !== (this.currentFacility.localContactName ?? '')
      || this.draftLocalContactPhone !== (this.currentFacility.localContactPhone ?? '')
      || this.draftTransportationEnabled !== !!this.currentFacility.transportationEnabled
      || this.draftMedicationEnabled !== !!this.currentFacility.medicationEnabled
      || regionTags.join('|') !== this.currentFacility.regionTags.join('|')
    );
  }

  saveDefinition(): void {
    if (!this.canSaveDefinition()) return;
    this.definitionChange.emit({
      facilityId: this.currentFacility.id,
      organizationId: this.draftOrganizationId,
      primaryAdministrator: this.draftPrimaryAdministrator.trim(),
      address: this.draftAddress.trim(),
      serviceAreaDescription: this.draftServiceAreaDescription.trim(),
      regionTags: this.draftRegionTags.split(',').map((item) => item.trim()).filter(Boolean),
      timeZone: this.draftTimeZone.trim(),
      licenseNumber: this.draftLicenseNumber.trim(),
      medicaidProviderId: this.draftMedicaidProviderId.trim(),
      npi: this.draftNpi.trim(),
      accreditation: this.draftAccreditation.trim(),
      goLiveDate: this.draftGoLiveDate.trim(),
      capacity: this.draftCapacity,
      operatingHours: this.draftOperatingHours.trim(),
      localContactName: this.draftLocalContactName.trim(),
      localContactPhone: this.draftLocalContactPhone.trim(),
      transportationEnabled: this.draftTransportationEnabled,
      medicationEnabled: this.draftMedicationEnabled,
    });
  }

  organizationName(organizationId: string): string {
    const organization = this.organizations.find((item) => item.id === organizationId);
    return organization?.dbaName || organization?.legalName || 'Unassigned organization';
  }

  activeParticipantsCount(facilityId = this.currentFacility.id): number {
    return this.participants.filter((item) => item.facilityId === facilityId && item.status === 'active').length;
  }

  urgentIssueCount(facilityId = this.currentFacility.id): number {
    return this.workItems.filter((item) => item.facilityId === facilityId && (item.severity === 'urgent' || item.severity === 'critical') && item.status !== 'resolved').length;
  }

  totalOpenIssues(facilityId = this.currentFacility.id): number {
    return this.workItems.filter((item) => item.facilityId === facilityId && item.status !== 'resolved').length;
  }

  utilizationPercent(facilityId = this.currentFacility.id): number {
    const facility = this.facilities.find((item) => item.id === facilityId) ?? this.currentFacility;
    if (!facility.capacity) return 0;
    return Math.min(999, Math.round((this.activeParticipantsCount(facilityId) / facility.capacity) * 100));
  }

  companyProgramsCount(): number {
    return this.facilities.reduce((sum, facility) => sum + facility.enabledFacilityProgramIds.length, 0);
  }

  draftFacilitiesCount(): number {
    return this.facilities.filter((item) => item.lifecycleStatus === 'draft').length;
  }

  readyFacilitiesCount(): number {
    return this.facilities.filter((item) => item.lifecycleStatus === 'active' || item.lifecycleStatus === 'approved').length;
  }

  currentFacilityExceptionSummary(): string {
    const urgent = this.urgentIssueCount();
    const open = this.totalOpenIssues();
    if (urgent > 0) return `${urgent} urgent exceptions`;
    if (open > 0) return `${open} open issues`;
    return 'No current critical exceptions';
  }

  facilitySupportsBuildingAddress(): boolean {
    return this.currentFacility.facilityType !== 'home-community-service-area';
  }

  lifecycleHint(): string {
    if (this.currentFacility.lifecycleStatus === 'draft') return 'Editable draft. Approve before go-live.';
    if (this.currentFacility.lifecycleStatus === 'approved') return 'Approved and awaiting activation.';
    if (this.currentFacility.lifecycleStatus === 'active') return 'Live operational facility.';
    return 'Suspended facility; operational access can be limited later.';
  }

  programBaseline(): { required: string[]; optional: string[] } {
    const type = this.currentFacility.facilityType;
    if (type === 'aba-clinic') {
      return { required: ['Clinic ABA'], optional: ['Assessment', 'Parent Training'] };
    }
    if (type === 'adult-day-center') {
      return { required: ['Adult Day'], optional: ['Memory Support', 'Transportation'] };
    }
    if (type === 'memory-care') {
      return { required: ['Memory Support'], optional: ['Adult Day', 'Medication'] };
    }
    if (type === 'home-community-service-area') {
      return { required: ['Home Care'], optional: ['Community Support', 'EVV'] };
    }
    if (type === 'assisted-living') {
      return { required: ['Assisted Living Support'], optional: ['Medication', 'Family Coordination'] };
    }
    if (type === 'group-home') {
      return { required: ['Residential Habilitation'], optional: ['Transportation', 'Medication'] };
    }
    if (type === 'transportation-depot') {
      return { required: ['Transportation'], optional: ['Dispatch Coordination'] };
    }
    return { required: [], optional: [] };
  }

  hasRequiredProgramCoverage(): boolean {
    const enabledNames = this.programs.map((item) => item.name.toLowerCase());
    return this.programBaseline().required.every((required) => enabledNames.some((name) => name.includes(required.toLowerCase())));
  }

  readinessChecks(): { label: string; detail: string; ready: boolean }[] {
    const hasIdentity = !!this.currentFacility.name.trim() && !!this.currentFacility.code.trim() && !!this.currentFacility.primaryAdministrator?.trim();
    const hasLocation = !!this.currentFacility.timeZone.trim() && (this.currentFacility.regionTags.length > 0) && (!!this.currentFacility.address?.trim() || !!this.currentFacility.serviceAreaDescription?.trim());
    const hasTemplate = !!this.templateSetup && ['validated', 'published'].includes(this.templateSetup.status);
    const hasIntake = !!this.intakeConfiguration && ['validated', 'published'].includes(this.intakeConfiguration.moduleStatus);
    const hasPrograms = this.hasRequiredProgramCoverage();
    return [
      { label: 'Identity and ownership', detail: 'Facility name, code, and primary administrator must be defined.', ready: hasIdentity },
      { label: 'Geography and time zone', detail: 'Facility location or service area, region tags, and time zone must be defined.', ready: hasLocation },
      { label: 'Program baseline', detail: 'Required programs for the selected facility type must be present.', ready: hasPrograms },
      { label: 'Template baseline', detail: 'Template setup should be validated or published before approval.', ready: hasTemplate },
      { label: 'Intake baseline', detail: 'Intake configuration should be validated or published before activation.', ready: hasIntake },
    ];
  }

  canApprove(): boolean {
    return this.currentFacility.lifecycleStatus === 'draft'
      && this.access.allowed
      && this.readinessChecks().slice(0, 4).every((item) => item.ready);
  }

  canActivate(): boolean {
    return this.currentFacility.lifecycleStatus === 'approved'
      && this.access.allowed
      && this.readinessChecks().every((item) => item.ready);
  }

  effectiveSummary(): { title: string; detail: string }[] {
    return [
      { title: 'Intake governance', detail: `Current intake governance is ${this.intakeConfiguration?.moduleStatus || 'draft'} for this facility.` },
      { title: 'Programs enabled', detail: `${this.programs.length} facility programs are active for this site.` },
      { title: 'Template setup', detail: `Template setup is ${this.templateSetup?.status || 'draft'} and remains facility scoped.` },
      { title: 'Operating principle', detail: 'Facility management defines behavior; Intake operations should consume the published output.' },
    ];
  }
}

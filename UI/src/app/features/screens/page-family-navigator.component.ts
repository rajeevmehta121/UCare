import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PageFamilyItem } from './page-family.models';
import { PageFamilyRowComponent } from './page-family-row.component';

@Component({
  selector: 'cp-page-family-navigator',
  imports: [NgFor, PageFamilyRowComponent],
  template: `
    <section class="panel page-family-panel">
      <div class="toolbar">
        <strong>Page Family Navigator</strong>
        <span>{{ items.length }} documented page families · route-level implementation queue</span>
      </div>
      <div class="page-family-head">
        <span>Page</span>
        <span>Status</span>
        <span>Validation</span>
        <span>Security</span>
        <span>Action</span>
      </div>
      <div class="page-family-list">
        <cp-page-family-row *ngFor="let item of items" [item]="item" (open)="open.emit($event)" />
      </div>
    </section>
  `,
})
export class PageFamilyNavigatorComponent {
  @Input() items: PageFamilyItem[] = [];
  @Output() open = new EventEmitter<PageFamilyItem>();
}

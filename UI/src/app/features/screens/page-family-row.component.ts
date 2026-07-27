import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PageFamilyItem } from './page-family.models';

@Component({
  selector: 'cp-page-family-row',
  imports: [NgClass],
  styles: [':host { display: contents; }'],
  template: `
    <button class="page-family-row" type="button" (click)="open.emit(item)">
      <span>
        <strong>{{ item.label }}</strong>
        <small>{{ item.routeFamily }} · {{ item.mobileMode }} · {{ item.permission }}</small>
      </span>
      <span><b [ngClass]="item.status">{{ item.status }}</b></span>
      <span>{{ item.validation }}</span>
      <span>{{ item.security }}</span>
      <span class="link-action">{{ item.action }}</span>
    </button>
  `,
})
export class PageFamilyRowComponent {
  @Input({ required: true }) item!: PageFamilyItem;
  @Output() open = new EventEmitter<PageFamilyItem>();
}

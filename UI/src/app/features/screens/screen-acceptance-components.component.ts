import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-screen-acceptance-components',
  imports: [NgFor],
  styles: [':host { display: contents; }'],
  template: `
    <article>
      <b>Components</b>
      <span *ngFor="let family of componentFamilies">{{ family }}</span>
    </article>
  `,
})
export class ScreenAcceptanceComponentsComponent {
  @Input() componentFamilies: string[] = [];
}

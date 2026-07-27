import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-screen-acceptance-pages',
  imports: [NgFor],
  styles: [':host { display: contents; }'],
  template: `
    <article>
      <b>Pages</b>
      <span *ngFor="let page of pages">{{ page }}</span>
    </article>
  `,
})
export class ScreenAcceptancePagesComponent {
  @Input() pages: string[] = [];
}

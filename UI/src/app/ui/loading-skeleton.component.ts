import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-loading-skeleton',
  imports: [NgFor],
  template: `
    <div class="loading-skeleton" aria-label="Loading records">
      <span *ngFor="let row of skeletonRows"></span>
    </div>
  `,
})
export class CpLoadingSkeletonComponent {
  @Input() count = 4;
  get skeletonRows(): number[] {
    return Array.from({ length: this.count }, (_, index) => index);
  }
}

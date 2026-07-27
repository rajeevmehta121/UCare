import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'cp-command-palette',
  imports: [NgFor],
  template: `
    <section class="command-palette" aria-label="Command palette">
      <input [value]="query" placeholder="Find command" aria-label="Command search" (input)="queryChange.emit($any($event.target).value)" />
      <button *ngFor="let command of commands" type="button" (click)="run.emit(command)">
        <strong>{{ command }}</strong>
        <span>Permission and tenant scope checked before execution</span>
      </button>
    </section>
  `,
})
export class CpCommandPaletteComponent {
  @Input() query = '';
  @Input() commands: string[] = [];
  @Output() queryChange = new EventEmitter<string>();
  @Output() run = new EventEmitter<string>();
}

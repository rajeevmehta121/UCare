import { Component } from '@angular/core';

@Component({
  selector: 'cp-operations-attendance-board-widget',
  template: `
    <section class="component-family-widget" data-screen="operations" data-component="attendance-board">
      <header>
        <b>attendance board</b>
        <span>service.submit</span>
      </header>
      <div>
        <span>Validation: Final service records require configured note, EVV, authorization, signature, and approval gates.</span>
        <span>Security: Protected clinical and billing actions are separated and independently audited.</span>
      </div>
      <button type="button">Review attendance board</button>
    </section>
  `,
})
export class OperationsAttendanceBoardComponentFamilyWidget {
  readonly screenId = 'operations';
  readonly componentFamily = 'attendance board';
  readonly sortOrder = 1;
}

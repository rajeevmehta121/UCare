import { Component } from '@angular/core';

@Component({
  selector: 'cp-workforce-credential-matrix-widget',
  template: `
    <section class="component-family-widget" data-screen="workforce" data-component="credential-matrix">
      <header>
        <b>credential matrix</b>
        <span>workforce.view</span>
      </header>
      <div>
        <span>Validation: Assignments block expired credentials, invalid scopes, toxic role combinations, and last-admin gaps.</span>
        <span>Security: Role assignment and delegation are audited and cannot approve their own elevation.</span>
      </div>
      <button type="button">Review credential matrix</button>
    </section>
  `,
})
export class WorkforceCredentialMatrixComponentFamilyWidget {
  readonly screenId = 'workforce';
  readonly componentFamily = 'credential matrix';
  readonly sortOrder = 2;
}

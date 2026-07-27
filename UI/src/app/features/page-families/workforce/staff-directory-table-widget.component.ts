import { Component } from '@angular/core';

@Component({
  selector: 'cp-workforce-staff-directory-table-widget',
  template: `
    <section class="component-family-widget" data-screen="workforce" data-component="staff-directory-table">
      <header>
        <b>staff directory table</b>
        <span>workforce.view</span>
      </header>
      <div>
        <span>Validation: Assignments block expired credentials, invalid scopes, toxic role combinations, and last-admin gaps.</span>
        <span>Security: Role assignment and delegation are audited and cannot approve their own elevation.</span>
      </div>
      <button type="button">Review staff directory table</button>
    </section>
  `,
})
export class WorkforceStaffDirectoryTableComponentFamilyWidget {
  readonly screenId = 'workforce';
  readonly componentFamily = 'staff directory table';
  readonly sortOrder = 1;
}

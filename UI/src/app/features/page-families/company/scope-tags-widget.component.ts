import { Component } from '@angular/core';

@Component({
  selector: 'cp-company-scope-tags-widget',
  template: `
    <section class="component-family-widget" data-screen="company" data-component="scope-tags">
      <header>
        <b>scope tags</b>
        <span>company.view</span>
      </header>
      <div>
        <span>Validation: Setup blocks missing addresses, time zones, billing responsibility, and enabled programs.</span>
        <span>Security: Organization administration actions require scoped company permissions and audit.</span>
      </div>
      <button type="button">Review scope tags</button>
    </section>
  `,
})
export class CompanyScopeTagsComponentFamilyWidget {
  readonly screenId = 'company';
  readonly componentFamily = 'scope tags';
  readonly sortOrder = 3;
}

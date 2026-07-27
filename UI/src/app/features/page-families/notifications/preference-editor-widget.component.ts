import { Component } from '@angular/core';

@Component({
  selector: 'cp-notifications-preference-editor-widget',
  template: `
    <section class="component-family-widget" data-screen="notifications" data-component="preference-editor">
      <header>
        <b>preference editor</b>
        <span>notifications.manage</span>
      </header>
      <div>
        <span>Validation: External messages require recipient authority, privacy preview, disclosure audit, and delivery policy checks.</span>
        <span>Security: Search and notifications never reveal protected names or counts outside authorized scope.</span>
      </div>
      <button type="button">Review preference editor</button>
    </section>
  `,
})
export class NotificationsPreferenceEditorComponentFamilyWidget {
  readonly screenId = 'notifications';
  readonly componentFamily = 'preference editor';
  readonly sortOrder = 2;
}

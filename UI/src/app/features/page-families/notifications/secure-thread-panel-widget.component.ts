import { Component } from '@angular/core';

@Component({
  selector: 'cp-notifications-secure-thread-panel-widget',
  template: `
    <section class="component-family-widget" data-screen="notifications" data-component="secure-thread-panel">
      <header>
        <b>secure thread panel</b>
        <span>notifications.manage</span>
      </header>
      <div>
        <span>Validation: External messages require recipient authority, privacy preview, disclosure audit, and delivery policy checks.</span>
        <span>Security: Search and notifications never reveal protected names or counts outside authorized scope.</span>
      </div>
      <button type="button">Review secure thread panel</button>
    </section>
  `,
})
export class NotificationsSecureThreadPanelComponentFamilyWidget {
  readonly screenId = 'notifications';
  readonly componentFamily = 'secure thread panel';
  readonly sortOrder = 3;
}

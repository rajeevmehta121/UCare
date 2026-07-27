import { Component } from '@angular/core';

@Component({
  selector: 'cp-notifications-compose-message-page',
  template: `
    <section class="page-family-component" data-screen="notifications" data-page="compose-message">
      <header>
        <b>compose message</b>
        <span>notifications.manage · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Notification rows show delivery state, recipient reason, preference, escalation, and disclosure state compactly.</span>
        <span>Validation: External messages require recipient authority, privacy preview, disclosure audit, and delivery policy checks.</span>
        <span>Security: Search and notifications never reveal protected names or counts outside authorized scope.</span>
        <span>Recovery: Delivery failures route to retry/escalation queues with preserved audit evidence.</span>
      </div>
      <button type="button">Open compose message Workspace</button>
    </section>
  `,
})
export class NotificationsComposeMessagePageFamilyComponent {
  readonly screenId = 'notifications';
  readonly pageFamily = 'compose message';
  readonly sortOrder = 6;
}

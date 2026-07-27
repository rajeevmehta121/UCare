import { Component } from '@angular/core';

@Component({
  selector: 'cp-notifications-notification-preferences-page',
  template: `
    <section class="page-family-component" data-screen="notifications" data-page="notification-preferences">
      <header>
        <b>notification preferences</b>
        <span>notifications.manage · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Notification rows show delivery state, recipient reason, preference, escalation, and disclosure state compactly.</span>
        <span>Validation: External messages require recipient authority, privacy preview, disclosure audit, and delivery policy checks.</span>
        <span>Security: Search and notifications never reveal protected names or counts outside authorized scope.</span>
        <span>Recovery: Delivery failures route to retry/escalation queues with preserved audit evidence.</span>
      </div>
      <button type="button">Open notification preferences Workspace</button>
    </section>
  `,
})
export class NotificationsNotificationPreferencesPageFamilyComponent {
  readonly screenId = 'notifications';
  readonly pageFamily = 'notification preferences';
  readonly sortOrder = 2;
}

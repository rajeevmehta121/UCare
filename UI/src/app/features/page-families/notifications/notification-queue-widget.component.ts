import { Component } from '@angular/core';

@Component({
  selector: 'cp-notifications-notification-queue-widget',
  template: `
    <section class="component-family-widget" data-screen="notifications" data-component="notification-queue">
      <header>
        <b>notification queue</b>
        <span>notifications.manage</span>
      </header>
      <div>
        <span>Validation: External messages require recipient authority, privacy preview, disclosure audit, and delivery policy checks.</span>
        <span>Security: Search and notifications never reveal protected names or counts outside authorized scope.</span>
      </div>
      <button type="button">Review notification queue</button>
    </section>
  `,
})
export class NotificationsNotificationQueueComponentFamilyWidget {
  readonly screenId = 'notifications';
  readonly componentFamily = 'notification queue';
  readonly sortOrder = 1;
}

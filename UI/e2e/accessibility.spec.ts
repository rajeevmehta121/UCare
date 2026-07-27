import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const auditedScreens = ['work', 'participants', 'transport', 'billing', 'documents', 'configuration'];

test.describe('Unified Care accessibility contract', () => {
  test.setTimeout(60_000);

  for (const screenId of auditedScreens) {
    test(`${screenId} screen has no serious or critical automated accessibility violations`, async ({ page }) => {
      await page.goto(`/${screenId}`);
      await expect(page.locator('h1')).toBeVisible();

      const results = await new AxeBuilder({ page })
        .disableRules(['color-contrast'])
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      const blockingViolations = results.violations.filter((violation) =>
        ['serious', 'critical'].includes(violation.impact ?? ''),
      );

      expect(
        blockingViolations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          nodes: violation.nodes.map((node) => node.target),
        })),
      ).toEqual([]);
    });
  }
});

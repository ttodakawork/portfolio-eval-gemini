import { test, expect } from '@playwright/test';

test('has title and navigates to pages', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Project A/);

  // Click the Experience link.
  await page.getByRole('link', { name: 'Experience' }).click();
  await expect(page).toHaveURL(/.*experience/);
  await expect(page.getByRole('heading', { name: '職務経歴' })).toBeVisible();

  // Click the Skills link.
  await page.getByRole('link', { name: 'Skills' }).click();
  await expect(page).toHaveURL(/.*skills/);
  await expect(page.getByRole('heading', { name: 'スキル' })).toBeVisible();

  // Click the Contact link.
  await page.getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/.*contact/);
  await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible();
});

test('contact form submission', async ({ page }) => {
  await page.goto('/contact');

  await page.fill('input[name="name"]', 'Test User');
  await page.fill('input[name="email"]', 'test@example.com');
  await page.fill('textarea[name="message"]', 'This is a test message.');

  await page.click('button[type="submit"]');

  // Assuming there's a success message after submission
  await expect(page.getByText('Message sent successfully!')).toBeVisible();
});

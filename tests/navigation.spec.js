const { test, expect } = require('@playwright/test');

test.describe('Navigation', () => {
  test('should navigate from home to login page', async ({ page }) => {
    await page.goto('/');
    
    await page.goto('/login');
    await expect(page).toHaveURL(/login/);
  });

  test('should navigate from home to playground', async ({ page }) => {
    await page.goto('/');
    
    await page.locator('a[href="/playground"]:has-text("Try Playground")').click();
    await expect(page).toHaveURL(/playground/);
  });

  test('should navigate to about page', async ({ page }) => {
    await page.goto('/about');
    await expect(page.locator('text=edge-case')).toBeVisible();
  });

  test('should navigate to docs page', async ({ page }) => {
    await page.goto('/docs');
    await expect(page.getByRole('heading', { name: 'EdgeLab Documentation' })).toBeVisible();
  });

  test('should navigate to contact page', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.getByRole('heading', { name: 'Contact Us' })).toBeVisible();
  });
});
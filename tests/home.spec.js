const { test, expect } = require('@playwright/test');

test.describe('Home Page', () => {
  test('should load home page successfully', async ({ page }) => {
    await page.goto('/');
    
    await expect(page).toHaveTitle(/Create Next App|EdgeLab|EdgeCase/i);
    await expect(page.getByRole('heading', { name: 'EdgeLab </>' })).toBeVisible();
  });

  test('should display main heading and description', async ({ page }) => {
    await page.goto('/');
    
    await expect(page.locator('text=Discover edge cases')).toBeVisible();
    await expect(page.locator('text=VS Code extension')).toBeVisible();
  });

  test('should have Install Extension button', async ({ page }) => {
    await page.goto('/');
    
    const installButton = page.locator('button:has-text("Install Extension")');
    await expect(installButton).toBeVisible();
  });

  test('should have Try Playground button linking to playground', async ({ page }) => {
    await page.goto('/');
    
    const playgroundLink = page.locator('a[href="/playground"]:has-text("Try Playground")');
    await expect(playgroundLink).toBeVisible();
  });

  test('should load video on home page', async ({ page }) => {
    await page.goto('/');
    
    const video = page.locator('video');
    await expect(video).toBeVisible();
  });
});
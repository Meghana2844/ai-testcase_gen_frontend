const { test, expect } = require('@playwright/test');

test.describe('Playground Page', () => {
  test('should load playground page successfully', async ({ page }) => {
    await page.goto('/playground');
    
    await expect(page.locator('h2').first()).toContainText('Code');
  });

  test('should have language selector', async ({ page }) => {
    await page.goto('/playground');
    
    const languageSelect = page.locator('select');
    await expect(languageSelect).toBeVisible();
    await expect(languageSelect).toHaveValue('python');
  });

  test('should have all language options', async ({ page }) => {
    await page.goto('/playground');
    
    const languageSelect = page.locator('select');
    await expect(languageSelect).toHaveValue('python');
    await languageSelect.selectOption('javascript');
    await expect(languageSelect).toHaveValue('javascript');
  });

  test('should have Generate Edge Cases button', async ({ page }) => {
    await page.goto('/playground');
    
    const generateButton = page.locator('button:has-text("Generate Edge Cases")');
    await expect(generateButton).toBeVisible();
  });

  test('should have View History button', async ({ page }) => {
    await page.goto('/playground');
    
    const historyButton = page.locator('button:has-text("View History")');
    await expect(historyButton).toBeVisible();
  });

  test('should toggle history drawer', async ({ page }) => {
    await page.goto('/playground');
    
    const historyButton = page.locator('button:has-text("View History")');
    await historyButton.click();
    
    const closeButton = page.locator('button:has-text("Close History")');
    await expect(closeButton).toBeVisible();
    
    await closeButton.click();
    await expect(historyButton).toBeVisible();
  });

  test('should have Output section', async ({ page }) => {
    await page.goto('/playground');
    
    await expect(page.locator('text=Output').first()).toBeVisible();
  });
});
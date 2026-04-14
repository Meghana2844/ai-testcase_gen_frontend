const { test, expect } = require('@playwright/test');

test.describe('Signup Page', () => {
  test('should load signup page successfully', async ({ page }) => {
    await page.goto('/signup');
    
    await expect(page.locator('h2')).toContainText('Create Account');
    await expect(page.locator('text=Join us')).toBeVisible();
  });

  test('should have username input field', async ({ page }) => {
    await page.goto('/signup');
    
    const usernameInput = page.locator('input[type="text"]').first();
    await expect(usernameInput).toBeVisible();
  });

  test('should have email input field', async ({ page }) => {
    await page.goto('/signup');
    
    const emailInput = page.locator('input[type="email"]');
    await expect(emailInput).toBeVisible();
  });

  test('should have password input fields', async ({ page }) => {
    await page.goto('/signup');
    
    const passwordInputs = page.locator('input[type="password"]');
    await expect(passwordInputs).toHaveCount(2);
  });

  test('should have Create Account button', async ({ page }) => {
    await page.goto('/signup');
    
    const createButton = page.locator('button:has-text("Create Account")');
    await expect(createButton).toBeVisible();
  });

  test('should have Log In link', async ({ page }) => {
    await page.goto('/signup');
    
    const loginLink = page.locator('a:has-text("Log In")');
    await expect(loginLink).toBeVisible();
  });

  test('should navigate to login page', async ({ page }) => {
    await page.goto('/signup');
    
    await page.locator('a:has-text("Log In")').click();
    
    await expect(page).toHaveURL(/login/);
    await expect(page.locator('h2')).toContainText('Welcome Back');
  });
});
const { test, expect } = require('@playwright/test');

test.describe('Forgot Password Page', () => {
  test('should load forgot password page', async ({ page }) => {
    await page.goto('/forgetpassword');
    
    await expect(page.locator('h2').first()).toContainText('Forgot Password');
  });

  test('should have email input', async ({ page }) => {
    await page.goto('/forgetpassword');
    
    await expect(page.locator('input[type="email"]')).toBeVisible();
  });

  test('should have send OTP button', async ({ page }) => {
    await page.goto('/forgetpassword');
    
    await expect(page.getByRole('button', { name: 'Send OTP' })).toBeVisible();
  });
});

test.describe('Reset Password Page', () => {
  test('should load reset password page', async ({ page }) => {
    await page.goto('/resetpassword');
    
    await expect(page.locator('h2').first()).toContainText('Forgot Password');
  });
});

test.describe('About Page', () => {
  test('should load about page', async ({ page }) => {
    await page.goto('/about');
    
    await expect(page.locator('text=edge-case')).toBeVisible();
  });
});

test.describe('Contact Page', () => {
  test('should load contact page', async ({ page }) => {
    await page.goto('/contact');
    
    await expect(page.getByRole('heading', { name: 'Contact Us' })).toBeVisible();
  });
  
  test('should have contact form', async ({ page }) => {
    await page.goto('/contact');
    
    await expect(page.locator('form')).toBeVisible();
  });
});

test.describe('Docs Page', () => {
  test('should load docs page', async ({ page }) => {
    await page.goto('/docs');
    
    await expect(page.getByRole('heading', { name: 'EdgeLab Documentation' })).toBeVisible();
  });
});
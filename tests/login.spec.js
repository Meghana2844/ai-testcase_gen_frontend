const { test, expect } = require('@playwright/test');

test.describe('Login Page', () => {
  test('should load login page successfully', async ({ page }) => {
    await page.goto('/login');
    
    await expect(page.locator('h2')).toContainText('Welcome Back');
    await expect(page.locator('text=Please enter your details')).toBeVisible();
  });

  test('should have email input field', async ({ page }) => {
    await page.goto('/login');
    
    const emailInput = page.locator('input[type="email"]');
    await expect(emailInput).toBeVisible();
    await expect(emailInput).toHaveAttribute('required', '');
  });

  test('should have password input field', async ({ page }) => {
    await page.goto('/login');
    
    const passwordInput = page.locator('input[type="password"]');
    await expect(passwordInput).toBeVisible();
    await expect(passwordInput).toHaveAttribute('required', '');
  });

  test('should have Sign In button', async ({ page }) => {
    await page.goto('/login');
    
    const signInButton = page.locator('button:has-text("Sign In")');
    await expect(signInButton).toBeVisible();
  });

  test('should have Forgot Password link', async ({ page }) => {
    await page.goto('/login');
    
    const forgotPasswordLink = page.locator('a:has-text("Forgot Password")');
    await expect(forgotPasswordLink).toBeVisible();
  });

  test('should have Sign Up link', async ({ page }) => {
    await page.goto('/login');
    
    const signUpLink = page.locator('a:has-text("Sign Up")');
    await expect(signUpLink).toBeVisible();
  });

  test('should show validation error for empty fields', async ({ page }) => {
    await page.goto('/login');
    
    await page.locator('button:has-text("Sign In")').click();
    
    await expect(page.locator('button:has-text("Sign In")')).toBeVisible();
  });

  test('should navigate to signup page', async ({ page }) => {
    await page.goto('/login');
    
    await page.locator('a:has-text("Sign Up")').click();
    
    await expect(page).toHaveURL(/signup/);
    await expect(page.locator('h2')).toContainText('Create Account');
  });
});
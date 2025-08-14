// tests/auth.setup.ts
import { test as setup, expect } from '@playwright/test';
import { request } from '@playwright/test';
import LoginApis from '../utils/LoginApis';
import { otpUser } from '../testData/users';

const authFile = 'storageState.json';

setup('authenticate', async ({ page }) => {
  const apiContext = await request.newContext();
  const loginApis = new LoginApis();
  const user = otpUser;

  try {
    console.log('Starting authentication setup...');
    
    // Step 1: Request OTP
    const otpResponse = await loginApis.logInUserName(apiContext, user);
    if (!otpResponse.ok()) {
      throw new Error(`OTP request failed with status ${otpResponse.status()}`);
    }

    const otpJson = await otpResponse.json();
    const token = otpJson.accesstoken;
    const otpCode = otpJson.otpcode;

    console.log('OTP received, proceeding with login...');

    // Step 2: Login with password
    const passwordLoginResp = await loginApis.logInUserPassword(apiContext, user, otpCode, token);
    if (!passwordLoginResp.ok()) {
      throw new Error(`Password login failed with status ${passwordLoginResp.status()}`);
    }

    const passwordLoginJson = await passwordLoginResp.json();
    const loginToken = passwordLoginJson.accesstoken;

    console.log('Login successful, setting up browser state...');

    // Step 3: Set up browser with authentication
    const baseUrl = process.env.UI_BASE_URL || 'https://staging-dashen-super-app-central-portal.vercel.app';
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');

    // Inject the login token into localStorage
    await page.evaluate((token) => {
      localStorage.setItem('accessToken', token);
    }, loginToken);

    // Reload to apply the authentication state
    await page.reload();
    await page.waitForLoadState('networkidle');

    // Verify authentication worked
    const authToken = await page.evaluate(() => localStorage.getItem('accessToken'));
    expect(authToken).toBeTruthy();

    // Save the authentication state
    await page.context().storageState({ path: authFile });
    
    console.log('Authentication setup completed successfully');
    
  } catch (error) {
    console.error('Authentication setup failed:', error);
    throw error;
  } finally {
    await apiContext.dispose();
  }
});

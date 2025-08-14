import { Page, Locator } from '@playwright/test';

export class OtpLoginPage {
  private page: Page;
  private usernameInput: Locator;
  private getOtpButton: Locator;
  private otpInputs: Locator;
  private verifyOtpButton : Locator;
  private passwordInput: Locator;
  private loginButton: Locator;
  private url: string;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput= page.locator('input[name="username"]');
    this.getOtpButton = page.locator('button:has-text("Get OTP")');
    this.otpInputs = page.locator('input.eagle-ui-pin-code-field');
    this.verifyOtpButton = page.locator('button:has-text("Verify OTP")');
    this.passwordInput= page.locator('input[name="password"]');
    this.loginButton = page.locator('button:has-text("Login")');
    this.verifyOtpButton = page.getByRole('button', { name: 'verify otp' });
    this.url = 'https://staging-dashen-super-app-central-portal.vercel.app/';
  }

  async load(): Promise<void> {
    await this.page.goto(this.url);
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  async clickGetOtp(): Promise<void> {
    await this.getOtpButton.click();
  }

  async enterOtp(otp: string): Promise<void> {
    const digits = otp.split('');
    for (let i = 0; i < digits.length; i++) {
      await this.otpInputs.nth(i).fill(digits[i]);
    }
  }
  getOtpInputLocator(): Locator {
  return this.otpInputs;
}


  async clickNext(): Promise<void> {
    await this.verifyOtpButton.click();
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickVerifyOtp(): Promise<void> {
    await this.loginButton.click();
  }
}

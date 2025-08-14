import { Page, Locator } from '@playwright/test';
import { promises } from 'dns';
 export default class LoginPageCps {
    private readonly smsButton:Locator;
    private readonly emailButton:Locator;
    private readonly bothButton:Locator;
    private readonly userNameInput:Locator;
    private readonly getOtpButton:Locator;
    private readonly otpInput:Locator;
    private readonly verifyOtpButton: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly homePageTitle: Locator;

constructor(private readonly page: Page) {
    this.smsButton = page.locator('#item', { hasText: 'SMS' });
    this.emailButton = page.locator('#email', { hasText: 'Email' });
    this.bothButton = page.locator('#both', { hasText: 'Both' });
    this.userNameInput = page.locator('#username');
    this.getOtpButton = page.locator('#getOTP');
    this.otpInput = page.locator('input[name="code"]');
    this.verifyOtpButton = page.locator('#verifyOTP');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login');
    this.homePageTitle= page.getByText('👋 Welcome to Dashen Super App Central Portal', { exact: true });
}

   async loadPage()
   {
    await this.page.goto('https://staging-dashen-super-app-central-portal.vercel.app/')
   }
    async clickSmsButton(): Promise<void> {
        await this.smsButton.click();
    }

    async clickEmailButton(): Promise<void> {
        await this.emailButton.click();
    }

    async clickBothButton(): Promise<void> {
        await this.bothButton.click();
    }

    async enterUserName(userName: string): Promise<void> {
        await this.userNameInput.fill(userName);
    }

    async clickGetOtpButton(): Promise<void> {
        await this.getOtpButton.click();
    }
    async enterOtp(code: string): Promise<void> {
       const inputs= await this.otpInput;
       const count= await inputs.count();
       for(let i=0;i< count;i++){
        await inputs.nth(i).fill(code[i]);
       }
    }
    async clickVerifyOtpButton(): Promise<void> {
        await this.verifyOtpButton.click();
    }
    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }
    async clickLoginButton(): Promise<void> {
        await this.loginButton.click();
    }
    getHomePageTitle():  Locator {
        return this.homePageTitle;
    }

    async interceptLoginOTPRequest(): Promise<string> {
       const otpResponse=await this.page.waitForResponse(
        response =>
            response.url().includes('https://sau.eaglelionsystems.com/v1.0/chatbirrapi/cpsauth/otp/request/dashops')&& response.status()===200
         );

       const responseBody=await otpResponse.json();
       const otpCode=responseBody.otpcode;

       console.log('✅ Intercepted OTP:', otpCode);

       return otpCode;
        }
    }


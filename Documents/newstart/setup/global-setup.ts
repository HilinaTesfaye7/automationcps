// setup/global-setup.ts
import { chromium, request, FullConfig } from "@playwright/test";
import LoginApis from "../utils/LoginApis";
import { otpUser } from "../testData/users";

async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch();
  const apiContext = await request.newContext();
  const loginApis = new LoginApis();
  const user = otpUser;

  try {
    // Step 1: Request OTP
    const otpResponse = await loginApis.logInUserName(apiContext, user);
    console.log("OTP request status:", otpResponse.status());
    
    const text = await otpResponse.text();
    console.log("OTP response text:", text);

    if (!otpResponse.ok()) {
      throw new Error(`OTP request failed with status ${otpResponse.status()}`);
    }

    let otpJson;
    try {
      otpJson = JSON.parse(text);
      console.log("OTP response JSON:", otpJson);
    } catch (e) {
      console.error("Failed to parse OTP response as JSON:", e);
      throw e;
    }

    const token = otpJson.accesstoken; // Adjust field if different
    console.log("Access Token:", token);

    const otpCode = otpJson.otpcode;
    console.log("OTP Code:", otpCode);

    // Step 2: Login with password
    const passwordLoginResp = await loginApis.logInUserPassword(apiContext, user, otpCode, token);
    
    if (!passwordLoginResp.ok()) {
      throw new Error(`Password login failed with status ${passwordLoginResp.status()}`);
    }
    
    const passwordLoginJson = await passwordLoginResp.json();
    console.log("Password login response status:", passwordLoginResp.status());
    
    const loginToken = passwordLoginJson.accesstoken; // Adjust field if different
     const loginTok = loginToken
    console.log("Login Token:", loginToken);

    // Step 3: Verify session
    const sessionResp = await loginApis.logInSetion(apiContext);
    console.log("Session status:", sessionResp.status());

    if (!sessionResp.ok()) {
      console.warn("Session verification failed, but continuing...");
    }

    // Step 4: Launch browser and save storage
    const userDataDir = "./user-data"; // folder to persist storage
    const context = await chromium.launchPersistentContext(userDataDir, {
      headless: true,
    });
    
    const page = await context.newPage();

    // Go to your UI so localStorage is available
    const baseUrl = process.env.UI_BASE_URL || "https://staging-dashen-super-app-central-portal.vercel.app";
    await page.goto(baseUrl);

    // Wait for page to load
    await page.waitForLoadState('networkidle');

    // Inject the login token into localStorage
    await page.evaluate((token) => {
      localStorage.setItem("__Secure-next-auth.session-token.0", token);
    }, loginToken);
console.log("loginToken:",loginToken);
console.log("token:",token);


    // Optional: Set any additional localStorage items if needed
    // await page.evaluate(() => {
    //   localStorage.setItem("someOtherKey", "someValue");
    // });
// Also set login token as a cookie (adjust domain/path as per your app)
    await context.addCookies([
      {
        name: "__Secure-next-auth.session-token.0",
        value: loginToken,
        domain: "staging-dashen-super-app-central-portal.vercel.app",
        path: "/",
        httpOnly: true, // change to true if server sets it as HTTP-only
        secure: true,
        sameSite: "Lax",
      },
    ]);
    // Reload so the app detects the token and sets the UI to logged-in state
    await page.reload();
    await page.waitForLoadState('networkidle');

    // Save the storage state for use in tests
    await context.storageState({ path: "storageState.json" });
    
    // Close context and browser
    await context.close();
    await browser.close();

    console.log("Global setup completed successfully");

  } catch (error) {
    console.error("Global setup failed:", error);
    await browser.close();
    throw error;
  } finally {
    // Clean up API context
    await apiContext.dispose();
  }
}

export default globalSetup ;

import { test, expect } from "@playwright/test";
import { CustomerPage } from "../pages/CustomerPage/customerpage";
import globalSetup from "../setup/global-setup"
import HomePage from "../pages/HomePage/home";
import fs from "fs";
import path from "path";


test.describe("Search Customer Modal Page Tests", () => {
  test("search user by name", async ({ page }) => {
    const baseUrl = process.env.UI_BASE_URL;
    // let dirname = "C:\Users\ENVY\Documents\newstart"
const storagePath = path.join( "storageState.json");

// Read and parse JSON
const storageState = JSON.parse(fs.readFileSync(storagePath, "utf-8"));

// Option 1: Get token from cookies
const cookieToken = storageState.cookies.find(
  (cookie:any) => cookie.name === "__Secure-next-auth.session-token.0"
)?.value;
console.log("Cookie token:", cookieToken);

// console.log("tokkoko",token);

    // let loginTok = globalSetup.
    //  const token = process.env.ACCESS_TOKEN;
if (!baseUrl) throw new Error("UI_BASE_URL is not defined");
  if (!cookieToken) throw new Error("ACCESS_TOKEN is not defined");
console.log("login token in test ",cookieToken);

    await page.goto(baseUrl);

     await page.evaluate(([token]) => {
    localStorage.setItem("accessToken", token);
  }, cookieToken);
    await page.reload();
    
    const homePage = new HomePage(page);
    const customerPage = new CustomerPage(page);
    // const customersCard = homePage.getCustomersCard();
    // console.log(await customersCard.count()); // should be 1
    // await expect(customersCard).toBeVisible({ timeout: 60000 });
    await homePage.clickCustomersCard();
    await expect(customerPage.virtualAccountsButton).toBeVisible();
    await customerPage.clickVirtualAccounts();
    await customerPage.enterSearchTerm("Kaleb Tilahun");
    await customerPage.clickSearchButton();
    await expect(customerPage.getCustomerIds()).toHaveText("10677529374631");
    await expect(customerPage.getCustomerName()).toHaveText("Kaleb Tilahun"); 
 
  });
});

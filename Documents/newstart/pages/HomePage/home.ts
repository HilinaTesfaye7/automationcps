import { Locator, Page } from "@playwright/test";

export default class HomePage {
  getHomePageTITLE(): any {
    throw new Error("Method not implemented.");
  }
  // getHomePageLabel(): any {
  //   throw new Error("Method not implemented.");
  // }
   getHomePageLabel(): Locator {
    return this.page.locator("text=Dashen Bank Super App Branch Portal");
  }
  
  private readonly dashboardCards: Locator;
  private readonly customersCard: Locator;
  private readonly merchantsCard: Locator;
  private readonly transactionsCard: Locator;
  private readonly dashboardCard: Locator;
  private readonly budgetSettingsCard: Locator;
  private readonly miniAppsCard: Locator;
  private readonly eventsAndTicketsCard: Locator;
  private readonly ruleEngineCard: Locator;
  private readonly productCodeCard: Locator;
  private readonly financialInstitutionsCard: Locator;
  private readonly bulkUserDisableCard: Locator;
  private readonly bulkServiceDisableCard: Locator;
  private readonly unlinkAccountsCard: Locator
  private readonly notificationsCard: Locator;
  private readonly advertsCard: Locator;
  private readonly customerFeedbacksCard: Locator;
  private readonly departmentsCard: Locator;
  private readonly usersCard: Locator;
  private readonly permissionGroupsCard: Locator;
 

  constructor(protected readonly page: Page) {
     this.dashboardCards = page.locator("h4.eagle-ui-title-h4");
    this.customersCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Customers" });
    this.merchantsCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Merchants" });
    this.transactionsCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Transaction" });
    this.dashboardCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Dashboard" });
    this.budgetSettingsCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Budget Settings" });
    this.miniAppsCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Mini Apps" });
    this.eventsAndTicketsCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Events And Tickets" });
    this.ruleEngineCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Rule Engine" });
    this.productCodeCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Product Code" });
    this.financialInstitutionsCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Financial Institutions" });
    this.bulkUserDisableCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Bulk User Disable" });
    this.bulkServiceDisableCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Bulk Service Disable" });
    this.unlinkAccountsCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Unlink Accounts" });
    this.notificationsCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Notifications" });
    this.advertsCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Adverts" });
    this.customerFeedbacksCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Customer Feedbacks" });
    this.departmentsCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Departments" });
    this.usersCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Users" });
    this.permissionGroupsCard = page.locator("h4.eagle-ui-title-h4").filter({ hasText: "Permission Groups" });        
  
    
  }

  // 📌 Getter methods
 
 
   getDashBoardCard(): Locator {
    return this.dashboardCards;
  }

   getCustomersCard(): Locator {
    return this.customersCard;
  }

  getMerchantsCard(): Locator {
    return this.dashboardCards.filter({ hasText: "Merchants" });
  }

  getTransactionsCard(): Locator {
    return this.dashboardCards.filter({ hasText: "Transaction" });
  }
getBudgetSettingsCard(): Locator {
    return this.budgetSettingsCard;
  } 
  getMiniAppsCard(): Locator {
    return this.miniAppsCard;
  }
  getEventsAndTicketsCard(): Locator {
    return this.eventsAndTicketsCard;
  }
  getRuleEngineCard(): Locator {
    return this.ruleEngineCard;
  }
  getProductCodeCard(): Locator {
    return this.productCodeCard;
  }
  getFinancialInstitutionsCard(): Locator {
    return this.financialInstitutionsCard;
  }
  getBulkUserDisableCard(): Locator {
    return this.bulkUserDisableCard;
  }
  getBulkServiceDisableCard(): Locator {
    return this.bulkServiceDisableCard;
  }
  getUnlinkAccountsCard(): Locator {
    return this.unlinkAccountsCard;
  }
  getNotificationsCard(): Locator {
    return this.notificationsCard;
  }
  getAdvertsCard(): Locator {
    return this.advertsCard;
  }
  getCustomerFeedbacksCard(): Locator {
    return this.customerFeedbacksCard;
  }
  getDepartmentsCard(): Locator {
    return this.departmentsCard;
  }
  getUsersCard(): Locator {
    return this.usersCard;
  }
  getPermissionGroupsCard(): Locator {
    return this.permissionGroupsCard;
  }

  // 🖱️ Action methods

  async clickDashboardCard(): Promise<void> {
    await this.getDashBoardCard().click();
  }
  async clickCustomersCard(): Promise<void> {
    await this.getCustomersCard().click();
  }
  async clickMerchantsCard(): Promise<void> {
    await this.getMerchantsCard().click();
  }
  async clickTransactionsCard(): Promise<void> {
    await this.getTransactionsCard().click();
  }
}

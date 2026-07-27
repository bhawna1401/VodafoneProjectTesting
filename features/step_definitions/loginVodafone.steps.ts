import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { chromium, type Browser, type Page, expect } from '@playwright/test';

let browser: Browser;
let page: Page;

Before(async function () {
    // Keep headless: false and slowMo enabled so you can watch each action step-by-step
    browser = await chromium.launch({ 
        headless: false, 
        slowMo: 1200 
    });
    page = await browser.newPage({ viewport: null });
});

Given('I navigate to Vodafone Australia homepage', { timeout: 60 * 1000 }, async function () {
    // 1. Navigate to Vodafone AU home domain
    await page.goto('https://www.vodafone.com.au/');
    // Wait for the network layer to be fully idle before interacting
    await page.waitForLoadState('networkidle');
});

When('I click on the My Vodafone login option', async function () {
    // 2. Click the main "Log in" or "My Vodafone" tracking icon on the global navigation header
    const loginLink = page.getByRole('button', { name: 'Login to myVodafone' }).first();
    await loginLink.click();
    await page.waitForLoadState('load');
    await page.waitForTimeout(3000);
});

When('I choose Manage account option',  async function() {
    // 3. Click on Manage account to start with either logging in or set up new registration
    const manAcct = page.getByText('Manage account');
    await manAcct.click();
    //await page.waitForLoadState('load');
    //await page.waitForTimeout(5000);
});

When('I click Set up new login', async function() {
    // 4. Click on set up new login button
    const newLoginbtn = page.getByRole('button', {name: 'Set up new login'});
    await newLoginbtn.click();
    await page.waitForLoadState('load');
    await page.waitForTimeout(3000);
});

When('I enter email as "test_automation@gmail.com"', async function() {
    // 5. Enter email id as test email
    await page.getByRole('textbox', {name: 'Email'}).fill('test_automation@gmail.com');
    await page.waitForLoadState('load');
    await page.waitForTimeout(3000);
});

Then('I should be able to click on the Continue button', async function() {
    // 6. Continue button is clickable only when email is entered
    await page.getByRole('button', {name: 'Continue'}).click();
    await page.waitForLoadState('load');
    await page.waitForTimeout(3000);
});

Then('I should land on new page to enter the Verification Code.', async function() {
    // 7. Verification code can be entered
    const heading = page.locator("//h2[text()='Enter code']");
    await expect(heading.first()).toBeVisible({timeout : 10000});

    const input = page.getByLabel('Enter code');
    //const input = page.locator('#otp-text-input');
    await expect(input).toBeVisible({ timeout: 10000 });
    await input.fill('123456');
    const a = await expect(input).toHaveValue('123456');
    console.log(`hi my name is billu --------------- $a`);

    //const resendCode = page.getByRole('button', {name:'Resend code '});
    //await resendCode.click();
    //await page.waitForTimeout(3000);

    const ContinueBtn = page.getByRole('button', {name:'Continue'});
    await expect(ContinueBtn).toBeEnabled({ timeout: 10000 });
    await ContinueBtn.click();
    //await page.waitForTimeout(3000);

    // optionally verify the next page or confirmation element after submission
    await expect(page).toHaveURL(/verification|account|success/, { timeout: 15000 });


});

After(async function () {
    // Clean up browser context after each test execution
    await page.close();
    await browser.close();
});

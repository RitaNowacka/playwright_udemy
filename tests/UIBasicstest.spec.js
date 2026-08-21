const {test, expect} = require('@playwright/test');

test.only('Child Windows',async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("#username");
    await page.goto("https://rahulshettyacademy.com/loginpagePractice/");
    const documentLink = page.locator("[href*='documents-request']");
   
    const [newPage] = await Promise.all([
    context.waitForEvent('page'),// This will wait for the new tab to open and return the page object for that tab
    documentLink.click()// This will open a new tab
    ])
    // now in a child window we can use the newPage object to perform actions on the new tab
    const text = await newPage.locator(".red").textContent();
    console.log(text);
    // get only the email from the text content
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    console.log(domain);
    //flipping to parent window and filling the username field with the domain extracted from the child window
    await page.locator("#username").fill(domain);
    console.log(await userName.inputValue());
    await page.pause();
});

test('UI Controls', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractice/");
    const userName = page.locator("#username");
    const password = page.locator("#password");
    const signIn = page.locator("#signInBtn");
    const dropdown = page.locator("select.form-control");
    const documentLink = page.locator("[href*='documents-request']");

    await expect(documentLink).toHaveAttribute('class','blinkingText');
    await userName.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await dropdown.selectOption("consult");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();

    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    console.log(await page.locator("#terms").isChecked());

    await signIn.click();
    await page.pause();
});
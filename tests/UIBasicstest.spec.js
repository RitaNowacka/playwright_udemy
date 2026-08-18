const {test, expect} = require('@playwright/test');

test('First Playwright Test',async ({browser})=>
{
   // chrome - plugins/cookies 
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
//playwright code
//step1
//step2 - enter u/p
//step3
});

test('Page Playwright Test',async ({page})=>
{
    await page.goto("https://google.com/");
//get title
    console.log(await page.title());
    await
    expect(page).toHaveTitle("Google");
});
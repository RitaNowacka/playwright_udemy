const {test, expect} = require('@playwright/test');

test.only('First Playwright Test',async ({browser})=>
{
   // chrome - plugins/cookies
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    const userName = page.locator("#username");
    const password = page.locator("#password");
    const signIn = page.locator("#signInBtn");

    await userName.type("rahulshetty");
    await password.type("learning");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signIn.click();

    const cardTitles = page.locator(".card-body a");
    // console.log(await cardTitles.first().textContent());
    // console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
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
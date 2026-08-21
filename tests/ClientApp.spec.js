const {test, expect} = require('@playwright/test');

test('Browser Context-Validating Error Login',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const userEmail = page.locator("#userEmail");
    const password = page.locator("#userPassword");
    const login = page.locator("#login");

    await userEmail.type("rahulshettyacademyzon@example.com");
    await password.type("Learning@830$3mK2");
    await login.click();

    // await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    // const allTitles = await cardTitles.allTextContents();
    // console.log(allTitles);
});
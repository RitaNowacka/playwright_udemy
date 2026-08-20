const {test, expect} = require('@playwright/test');

test.only('First Playwright Test',async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    // console.log(await page.title());
    await page.locator(".text-reset").click();
    const firstName = page.locator("#firstName");
    const lastName = page.locator("#lastName");
    const userEmail = page.locator("#userEmail");
    const userPhone = page.locator("#userMobile");
    const occupation = page.locator("[formcontrolname='occupation']");
    const gender = page.locator("[formcontrolname='gender']");
    const password = page.locator("[formcontrolname='userPassword']");
    const confirmPassword = page.locator("#confirmPassword");
    const over18 = page.locator("input[type='checkbox']");
    const login = page.locator("#login");

    await firstName.type("rahulshetty");
    await lastName.type("academy");
    await userEmail.type("rahulshettyacademyzon@example.com");
    await userPhone.type("1234567890");
    await occupation.selectOption("Student");
    await gender.click({ selector: "[type='radio'][value='Female']" });
    await password.type("Learning@830$3mK2");
    await confirmPassword.type("Learning@830$3mK2");
    await over18.check();
    await login.click();

    await page.locator(".btn.btn-primary").click();
    await userEmail.type("rahulshettyacademyzon@example.com");
    await password.type("Learning@830$3mK2");
    await login.click();
    // console.log(await page.locator("[style*='block']").textContent());
    // await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    // await userName.fill("");
    // await userName.fill("rahulshettyacademy");
    // await password.fill("Learning@830$3mK2");
    // await signIn.click();

    const cardTitles = page.locator(".card-body b");
    console.log(await cardTitles.first().textContent());
    // console.log(await cardTitles.nth(1).textContent());
    // const allTitles = await cardTitles.allTextContents();
    // console.log(allTitles);
});

test('Page Playwright Test',async ({page})=>
{
    await page.goto("https://google.com/");
    console.log(await page.title());
    await
    expect(page).toHaveTitle("Google");
});
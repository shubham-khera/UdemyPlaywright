 const {test, expect} = require('@playwright/test');


 test.only('Browser Context Playwright test', async ({browser})=>
 {
      const context = await browser.newContext();
      const page =  await context.newPage();
      const userName = page.locator("#username");
      const password = page.locator("[type='password']");
      const signInBtn = page.locator("#signInBtn");
      const itemTitles = page.locator(".card-body a");



      await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
      console.log(await page.title());
      // CSS
      await userName.fill("rahulshetty");
      await password.fill("learning");
      await signInBtn.click();
      // wait until this locator is visible
      await page.locator("[style*='block']");
      console.log(await page.locator("[style*='block']").textContent());
      await expect(page.locator("[style*='block']")).toHaveText("Incorrect username/password.");

      //login again with valid credentials
      await userName.fill("rahulshettyacademy");
      await password.fill("learning");
      await signInBtn.click();
      console.log( await page.title());
      await expect(page).toHaveTitle("ProtoCommerce");
      console.log( await page.title());
      console.log(await itemTitles.nth(0).textContent());
      console.log(await itemTitles.first().textContent());
      console.log(await itemTitles.last().textContent());

      const allTitles = await itemTitles.allTextContents();
      console.log(allTitles);
 });

 test('@Web Browser Context-Validating Error login', async ({browser})=>
 {
      const context = await browser.newContext();
      const page =  await context.newPage();
      await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
      await page.locator("#username").fill("learning");
 });

 test('Page Playwright test', async ({page})=>
 {
      await page.goto("https://google.com");
      console.log(await page.title());
      await expect(page).toHaveTitle(/Google/);
      
 });

 test('Treadspace Title Test', async ({page})=>
 {
      await page.goto("https://treadspace.adaptwaresolutions.com/");
      console.log(await page.title());
      await expect(page).toHaveTitle(/TreadSpace/);
      // await page.screenshot({path:'treadspace.png'});
      await page.click('text=Login');
      console.log(await page.title());
      await page.pause();
      
 });
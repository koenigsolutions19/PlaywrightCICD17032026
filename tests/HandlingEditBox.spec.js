const{test, expect} = require('@playwright/test')

test('Handling Editbox', async({page}) => {

    await page.goto('https://register.rediff.com/register/register.php?FormName=user_details');

    await expect(page.getByPlaceholder('Enter your full name')).toBeVisible()
    await expect(page.getByPlaceholder('Enter your full name')).toBeEnabled
    await expect(page.getByPlaceholder('Enter your full name')).toBeEmpty
    await (page.getByPlaceholder('Enter your full name')).fill('Satish')
    await page.waitForTimeout(2000)
    await (page.getByPlaceholder('Enter your full name')).clear

    await page.locator('[title="Rediff Login"]').click();

    await page.locator('#login1').fill('satishgangwani19')
    await page.locator('#password').fill('Sati1234$')
    await page.locator('[name="proceed"]').click()
});
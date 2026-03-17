const{test, expect} = require('@playwright/test')

test('Handling radio button', async({page}) => {

await page.goto('https://register.rediff.com/register/register.php?FormName=user_details');

let isSelected = await page.locator('input[value="f"]').isChecked();
console.log('status of female radio button', isSelected); // true or false

await page.locator('input[value="f"]').check();
isSelected = await page.locator('input[value="f"]').isChecked();
console.log('status of female radio button', isSelected); // true or false

let radios = page.locator('input[type="radio"]');

await expect(radios).toHaveCount(2)


})
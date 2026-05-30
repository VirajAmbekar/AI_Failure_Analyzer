import {test, expect} from '@playwright/test'

test('Check dashbaord visible test', async ({page}) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');  
  await expect(page).toHaveTitle('OrangeHRM');

// using playwright pause you can pause any where and add code and resume the execution
await page.pause();   


//   await page.getByRole('textbox', { name: 'Username' }).click(); using xpath selector
  await page.click('//input[@name="username"]');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
//   await page.getByRole('textbox', { name: 'Password' }).click(); using role selector
//   await page.click('input[name="password"]'); using text selector
await page.locator('text=Password').click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
//   await page.getByRole('button', { name: 'Login' }).click(); using locator
await page.locator('button:has-text("Login")').click();
  await expect(page.getByRole('link', { name: 'client brand banner' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
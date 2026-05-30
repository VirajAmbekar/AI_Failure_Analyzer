
import {test, expect} from '@playwright/test'

test('Login test', async ({page, context}) => {

//   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
//   expect(page).toHaveTitle('OrangeHRM')

await context.tracing.start({ screenshots: true, snapshots: true });

 await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await expect(page).toHaveTitle('OrangeHRM')
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('link', { name: 'client brand bannar' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await context.tracing.stop({ path: 'trace.zip' });

});
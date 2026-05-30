
// import {test, expect} from '@playwright/test'


// test('Login test', async ({page}) => {

// //   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
// //   expect(page).toHaveTitle('OrangeHRM')

//  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//   await expect(page).toHaveTitle('OrangeHRM')
//   await page.getByRole('textbox', { name: 'Username' }).click();
//   await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
//   await page.getByRole('textbox', { name: 'Password' }).click();
//   await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
//   await page.getByRole('button', { name: 'Login' }).click();
//   await expect(page.getByRole('link', { name: 'client brand banner' })).toBeVisible();
//   await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

// });

import { test, expect } from '@playwright/test'

const collectedLogs: string[] = [];
const failedRequests: string[] = [];

test.beforeEach(async ({ page }) => {
  page.on('console', msg => collectedLogs.push(msg.text()));
  page.on('requestfailed', req => failedRequests.push(req.url()));
});

test('Login test', async ({page}) => {

//   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
//   expect(page).toHaveTitle('OrangeHRM')

 await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await expect(page).toHaveTitle('OrangeHRM')
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'cod' }).click();
  await expect(page.getByRole('link', { name: 'client brand banner' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

});

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    await fetch('http://localhost:3001/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        error: testInfo.error?.message,
        logs: collectedLogs,
        network: failedRequests
      })
    }).then(r => r.json()).then(r => console.log('AI Analysis:\n', r.analysis));
  }
});
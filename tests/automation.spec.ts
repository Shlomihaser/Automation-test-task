import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {

    // 1. Go to the URL
    await page.goto('https://test.netlify.app/');

    // 2. Fill values in the Name,Email,Phone,Company & website fields.
    await page.fill('input[id="name"]', 'Shlomi');
    await page.fill('input[id="email"]', 'hasshlomi21@gmail.com');
    await page.fill('input[id="phone"]', '0546995602');
    await page.fill('input[id="company"]', 'Jones Software');
    await page.fill('input[id="website"]', 'https://www.linkedin.com/in/shlomihaser');
    
    // 3. Change the Number of Employees from 1-10 to 51-500
    await page.selectOption('select[id="employees"]', '51-500');

    // 4. Create  a screenshot of the page
    await page.screenshot({ path: 'test-page-screenshot.png' });

    // 5.Click the request a call back button
    await page.locator('button:text("Request a call back")').click();

    await expect(page.getByRole('heading', { name: /thank you/i })).toBeVisible();
    // 6. Console log when reaching the thank you page
    console.log('Thank you page reached');
});


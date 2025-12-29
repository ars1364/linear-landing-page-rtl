const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 }
  });

  console.log('1. Starting on Persian (FA) page...');
  await page.goto('http://localhost:3005/fa', { timeout: 60000 });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  // Take screenshot of FA page
  await page.screenshot({ path: 'screenshots/test-1-fa-initial.png' });
  console.log('   Screenshot: screenshots/test-1-fa-initial.png');

  // Check current URL
  console.log('   Current URL:', page.url());

  // Click EN button to switch to English
  console.log('2. Clicking EN button to switch to English...');
  await page.click('button:has-text("EN")');
  await page.waitForTimeout(2000);

  // Take screenshot of EN page
  await page.screenshot({ path: 'screenshots/test-2-en-after-switch.png' });
  console.log('   Screenshot: screenshots/test-2-en-after-switch.png');
  console.log('   Current URL:', page.url());

  // Click FA button to switch back to Persian
  console.log('3. Clicking FA button to switch back to Persian...');
  await page.click('button:has-text("فا")');
  await page.waitForTimeout(2000);

  // Take screenshot of FA page again
  await page.screenshot({ path: 'screenshots/test-3-fa-after-switch.png' });
  console.log('   Screenshot: screenshots/test-3-fa-after-switch.png');
  console.log('   Current URL:', page.url());

  await browser.close();
  console.log('\nTest completed! Check screenshots folder.');
})();

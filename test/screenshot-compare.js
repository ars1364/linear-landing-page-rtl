const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 }
  });

  // Screenshot English (LTR) version
  console.log('Taking English (LTR) screenshot...');
  await page.goto('http://localhost:3005/en', { timeout: 60000 });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  // Find and scroll to Foundation section
  const foundationEN = await page.locator('text=Built on strong foundations').first();
  await foundationEN.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);

  await page.screenshot({
    path: 'screenshots/foundation-en-ltr.png',
    fullPage: false
  });
  console.log('Saved: screenshots/foundation-en-ltr.png');

  // Screenshot Persian (RTL) version
  console.log('Taking Persian (RTL) screenshot...');
  await page.goto('http://localhost:3005/fa', { timeout: 60000 });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  const foundationFA = await page.locator('text=ساخته شده بر پایه‌های محکم').first();
  await foundationFA.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);

  await page.screenshot({
    path: 'screenshots/foundation-fa-rtl.png',
    fullPage: false
  });
  console.log('Saved: screenshots/foundation-fa-rtl.png');

  await browser.close();
  console.log('Done! Compare the two screenshots.');
})();

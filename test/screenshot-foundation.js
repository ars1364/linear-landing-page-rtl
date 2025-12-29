const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 }
  });

  // Navigate to the Persian version with longer timeout
  await page.goto('http://localhost:3005/fa', { timeout: 60000 });

  // Wait for page to load
  await page.waitForLoadState('networkidle');

  // Wait a bit more for animations
  await page.waitForTimeout(2000);

  // Find the Foundation section by the heading text
  const foundationSection = await page.locator('text=ساخته شده بر پایه‌های محکم').first();

  // Scroll to the section
  await foundationSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);

  // Take a screenshot of the viewport showing the Foundation section
  await page.screenshot({
    path: 'screenshots/foundation-section-fa.png',
    fullPage: false
  });

  // Also take a full page screenshot for context
  await page.screenshot({
    path: 'screenshots/fullpage-fa.png',
    fullPage: true
  });

  console.log('Screenshots saved to:');
  console.log('- screenshots/foundation-section-fa.png');
  console.log('- screenshots/fullpage-fa.png');

  await browser.close();
})();

import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  console.log('🔍 Navigating to /admin...\n');
  
  try {
    const nav = await page.goto('https://www.reillydesignstudio.com/admin', {
      waitUntil: 'load',
      timeout: 15000
    });
    
    // Wait a bit for any client-side redirects
    await page.waitForLoadState('networkidle').catch(() => {});
    
    console.log(`✅ Page loaded\n`);
    console.log(`📍 Final URL: ${page.url()}`);
    console.log(`📄 Page title: ${await page.title()}`);
    console.log(`🔢 Response status: ${nav?.status()}\n`);
    
    // Get HTML
    const html = await page.content();
    
    console.log('📊 Page Analysis:');
    console.log(`  - Page size: ${html.length} bytes`);
    console.log(`  - Is 404 page: ${html.includes('404: This page could not be found') ? '✅ YES' : '❌ NO'}`);
    console.log(`  - Has Clerk script: ${html.includes('clerk') ? '✅ YES' : '❌ NO'}`);
    console.log(`  - Has sign form: ${html.includes('form') ? '✅ YES' : '❌ NO'}\n`);
    
    // Check for error messages
    if (html.includes('404')) {
      console.log('❌ PROBLEM: Page shows 404 error');
      console.log('   The /sign-in page route is not being found\n');
      
      console.log('🔎 Possible causes:');
      console.log('  1. Sign-in page file not created');
      console.log('  2. Sign-in page has syntax errors');
      console.log('  3. Build failed silently');
      console.log('  4. Vercel deployment incomplete\n');
    }
    
    // Screenshot
    await page.screenshot({ path: '/tmp/clerk-admin-debug.png' });
    console.log('📸 Screenshot saved\n');
    
    // Show first 300 chars of HTML
    console.log('📄 Page HTML (first 400 chars):');
    console.log(html.substring(0, 400) + '...\n');
    
  } catch (error) {
    console.log(`❌ ERROR: ${error.message}`);
  } finally {
    await browser.close();
  }
})();

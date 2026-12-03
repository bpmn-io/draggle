import { playwright } from '@vitest/browser-playwright';
import { preview } from '@vitest/browser-preview';
import { defineConfig } from 'vite';

const HEADLESS = !!process.env.HEADLESS;

const TEST_BROWSERS = (process.env.TEST_BROWSERS || HEADLESS ? 'chromium' : 'chrome').split(',');

export default defineConfig({
  test: {
    globals: true,
    browser: {
      enabled: true,
      headless: HEADLESS,
      provider: HEADLESS ? playwright() : preview(),
      instances: TEST_BROWSERS.map(
        browser => ({ browser })
      )
    }
  }
});

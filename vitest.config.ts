import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["{src,playground/app}/**/*.test.{ts,tsx}"],
    environment: "jsdom",
    // Testing Library only cleans up between tests when afterEach is global.
    globals: true,
    // Otherwise CSS imports are empty, and tests that check class names against theme.css would see nothing.
    css: true,
  },
});

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// component and hook tests; the plain unit tests in tests/ run on Node's test runner
export default defineConfig({
  plugins: [react()],
  test: { environment: "jsdom", include: ["tests/ui/**/*.test.jsx"] },
});

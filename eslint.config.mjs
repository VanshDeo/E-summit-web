import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  { ignores: [".next/**", "**/._*", "src/**", "vite.config.ts", "vitest.config.ts"] },
  ...nextVitals,
  ...nextTs,
];

export default eslintConfig;

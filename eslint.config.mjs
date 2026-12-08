import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  globalIgnores([".open-next/", ".wrangler/", ".vercel/"]),
  { rules: { "@typescript-eslint/no-explicit-any": "off" } },
  {
    files: [
      "src/components/Header.tsx",
      "src/components/admin/ProfileImageCropper.tsx",
    ],
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
  {
    files: ["src/components/CompactAdSlider.tsx"],
    rules: { "react-hooks/refs": "warn" },
  },
]);

import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import storybook from "eslint-plugin-storybook";

export default tseslint.config(
  eslint.configs.recommended,
  tseslint.configs.recommended,
  storybook.configs["flat/recommended"],
  {
    plugins: {
      "react-hooks": reactHooks,
    },
    ignores: ["node_modules/**", "dist/**", "storybook-static/**"],
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },
);

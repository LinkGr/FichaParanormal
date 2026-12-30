import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import betterTailwind from "eslint-plugin-better-tailwindcss";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
	{
		ignores: ["dist", "node_modules", "*.config.js"],
	},
	js.configs.recommended,
	...tseslint.configs.recommended,
	{
		files: ["**/*.{ts,tsx}"],
		languageOptions: {
			ecmaVersion: "latest",
			sourceType: "module",
			globals: globals.browser,
		},
		plugins: {
			"react-hooks": reactHooks,
			"react-refresh": reactRefresh,
			"better-tailwindcss": betterTailwind,
		},
		settings: {
			"better-tailwindcss": {
				entryPoint: "src/styles/index.css",

				callees: ["twMerge", "twJoin", "tv", "cn"],
			},
		},
		rules: {
			...reactHooks.configs.recommended.rules,
			...betterTailwind.configs["recommended-warn"].rules,
			"better-tailwindcss/enforce-consistent-class-order": "off",
			"react-refresh/only-export-components": [
				"warn",
				{ allowConstantExport: true },
			],
			"@typescript-eslint/no-unused-vars": [
				"warn",
				{ argsIgnorePattern: "^_" },
			],
			"better-tailwindcss/enforce-consistent-line-wrapping": "off",
		},
	},
	eslintConfigPrettier,
]);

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
				// Caminho do CSS onde está o @import "tailwindcss";
				entryPoint: "src/styles/index.css",
				// Opcional: funções extras onde você escreve classes Tailwind
				callees: ["twMerge", "twJoin", "tv", "cn"],
			},
		},
		rules: {
			...reactHooks.configs.recommended.rules,
			// Regras de corretude (pega classes inválidas, duplicadas e conflitos)
			...betterTailwind.configs["recommended-warn"].rules,
			// Desativa a ordenação no ESLint se você já faz isso no Prettier
			"better-tailwindcss/enforce-consistent-class-order": "off",
			"react-refresh/only-export-components": [
				"warn",
				{ allowConstantExport: true },
			],
			"@typescript-eslint/no-unused-vars": [
				"warn",
				{ argsIgnorePattern: "^_" },
			],
		},
	},
	// Continua sempre por último
	eslintConfigPrettier,
]);

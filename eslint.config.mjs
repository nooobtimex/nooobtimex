import js from '@eslint/js'
import next from '@next/eslint-plugin-next'

// `bun lint` runs these plugins natively, so the config only names them.
const native = {}
// Without a parser of this name `bun lint` reads TypeScript as plain JavaScript.
const tsParser = {
	meta: { name: 'typescript-eslint/parser' },
	parseForESLint: () => {
		throw new Error('This config runs under `bun lint`, which parses TypeScript itself; ESLint cannot use it.')
	}
}

// typescript-eslint's `recommended` set.
const tsRules = {
	'no-array-constructor': 'off',
	'no-unused-expressions': 'off',
	'no-unused-vars': 'off',
	'@typescript-eslint/ban-ts-comment': 'error',
	'@typescript-eslint/no-array-constructor': 'error',
	'@typescript-eslint/no-duplicate-enum-values': 'error',
	'@typescript-eslint/no-empty-object-type': 'error',
	'@typescript-eslint/no-explicit-any': 'error',
	'@typescript-eslint/no-extra-non-null-assertion': 'error',
	'@typescript-eslint/no-misused-new': 'error',
	'@typescript-eslint/no-namespace': 'error',
	'@typescript-eslint/no-non-null-asserted-optional-chain': 'error',
	'@typescript-eslint/no-require-imports': 'error',
	'@typescript-eslint/no-this-alias': 'error',
	'@typescript-eslint/no-unnecessary-type-constraint': 'error',
	'@typescript-eslint/no-unsafe-declaration-merging': 'error',
	'@typescript-eslint/no-unsafe-function-type': 'error',
	'@typescript-eslint/no-unused-expressions': 'error',
	'@typescript-eslint/no-unused-vars': 'error',
	'@typescript-eslint/no-wrapper-object-types': 'error',
	'@typescript-eslint/prefer-as-const': 'error',
	'@typescript-eslint/prefer-namespace-keyword': 'error',
	'@typescript-eslint/triple-slash-reference': 'error'
}

// eslint-plugin-react-hooks' `recommended` set.
const hooksRules = {
	'react-hooks/config': 'error',
	'react-hooks/error-boundaries': 'error',
	'react-hooks/exhaustive-deps': 'warn',
	'react-hooks/gating': 'error',
	'react-hooks/globals': 'error',
	'react-hooks/immutability': 'error',
	'react-hooks/incompatible-library': 'warn',
	'react-hooks/preserve-manual-memoization': 'error',
	'react-hooks/purity': 'error',
	'react-hooks/refs': 'error',
	'react-hooks/rules-of-hooks': 'error',
	'react-hooks/set-state-in-effect': 'error',
	'react-hooks/set-state-in-render': 'error',
	'react-hooks/static-components': 'error',
	'react-hooks/unsupported-syntax': 'warn',
	'react-hooks/use-memo': 'error'
}

export default [
	{
		ignores: [
			'node_modules',
			'.next',
			'dist',
			'tailwind.config.ts',
			'next-env.d.ts',
			'.claude/worktrees/**',
			'.agents/skills/update-docs/**'
		]
	},
	js.configs.recommended,
	{
		files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'],
		plugins: { '@next/next': next, '@typescript-eslint': native, 'react-hooks': native },
		languageOptions: { parser: tsParser, ecmaVersion: 'latest', sourceType: 'module' },
		rules: {
			...next.configs.recommended.rules,
			...next.configs['core-web-vitals'].rules,
			...hooksRules,
			...tsRules,
			// Plain <img> is deliberate, not an oversight. `next/image` was dropped so the
			// runtime container never loads sharp/libvips; `images.unoptimized` is set in
			// next.config.ts. Every asset in public/ is already WebP, so the optimizer was
			// buying nothing. Left on, this rule would emit a permanent warning per call site.
			'@next/next/no-img-element': 'off'
		}
	},
	{
		// The type checker already covers these in TypeScript.
		files: ['**/*.{ts,tsx}'],
		rules: {
			'constructor-super': 'off',
			'getter-return': 'off',
			'no-class-assign': 'off',
			'no-const-assign': 'off',
			'no-dupe-args': 'off',
			'no-dupe-class-members': 'off',
			'no-dupe-keys': 'off',
			'no-func-assign': 'off',
			'no-import-assign': 'off',
			'no-new-native-nonconstructor': 'off',
			'no-obj-calls': 'off',
			'no-redeclare': 'off',
			'no-setter-return': 'off',
			'no-this-before-super': 'off',
			'no-undef': 'off',
			'no-unreachable': 'off',
			'no-unsafe-negation': 'off',
			'no-with': 'off',
			'no-var': 'error',
			'prefer-const': 'error',
			'prefer-rest-params': 'error',
			'prefer-spread': 'error'
		}
	}
]

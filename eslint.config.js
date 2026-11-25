'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	resources: [ 'resources/**' ],
	modules: [ 'modules/**' ],
	qunit: [ 'tests/qunit/**' ],
	selenium: [ 'tests/selenium/**' ]
};

// Was resources/.eslintrc.json
const resourcesConfig = [
	wikimedia( 'client', 'jquery', 'mediawiki' ),
	{
		rules: {
			'no-jquery/no-event-shorthand': 'off',
			'no-jquery/no-global-selector': 'off',
			'no-jquery/no-extend': 'warn'
		}
	}
];

// Was modules/.eslintrc.json
const modulesConfig = [
	resourcesConfig,
	{
		rules: {
			'no-jquery/no-done-fail': 'warn',
			'mediawiki/no-unlabeled-buttonwidget': 'warn'
		}
	}
];

module.exports = defineConfig( [
	globalIgnores( [
		// Build
		'vendor/',
		'docs/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// Gruntfile.js, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'server' ) ]
	},

	// Code which runs in MediaWiki
	{
		files: rootDirs.resources,
		extends: [ resourcesConfig ]
	},
	{
		files: rootDirs.modules,
		extends: [ modulesConfig ]
	},

	// Tests
	{
		files: rootDirs.qunit,
		extends: [ modulesConfig, wikimedia( 'qunit' ) ],
		languageOptions: {
			sourceType: 'commonjs'
		}
	},
	{
		files: rootDirs.selenium,
		extends: [ wikimedia( 'selenium' ) ],
		languageOptions: {
			sourceType: 'module',
			globals: {
				mw: 'readonly'
			}
		},
		rules: {
			'wdio/no-pause': 'warn'
		}
	}
] );

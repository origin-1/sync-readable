import { createConfig }     from '@origin-1/eslint-config';
import eslintPluginOrigin1  from '@origin-1/eslint-plugin';
import globals              from 'globals';

const config =
await createConfig
(
    { ignores: ['coverage', 'playground/gulp/jsdoc'] },
    { languageOptions: { globals: globals.node } },
    {
        files:              ['*.js'],
        jsVersion:          5,
        languageOptions:    { sourceType: 'commonjs' },
    },
    {
        files:              ['*.mjs'],
        jsVersion:          2025,
    },
    {
        files:              ['*.ts'],
        tsVersion:          '2.0.0',
    },
    {
        files:              ['playground/**/*.js'],
        jsVersion:          2025,
        languageOptions:    { sourceType: 'commonjs' },
        rules:
        {
            'n/no-unpublished-import':  'off',
            'n/no-unpublished-require': 'off',
        },
    },
    {
        files:              ['**/*.json'],
        jsonVersion:        'standard',
    },
    {
        files:              ['**/tsconfig.json'],
        language:           'json/jsonc',
        languageOptions:    { allowTrailingCommas: true },
    },
    {
        files:              ['**/package.json'],
        plugins:            { origin1: eslintPluginOrigin1 },
        rules:              { 'origin1/package-json-fields': 'error' },
    },
);

export default config;

import antfu from '@antfu/eslint-config'

export default antfu({
  // Both demos are generated elsewhere and copied in: my-garden is a build
  // output, praonica comes from export_praonica_demo.py in the praonica repo.
  ignores: ['cloudflare-dist/**', '.claude/**', 'AGENTS.md', 'public/demos/my-garden/**', 'public/demos/praonica/**'],
  formatters: true,
  unocss: true,
  astro: true,
  test: false, // Tests use Node's built-in runner.
}, {
  files: ['**/*.astro', '**/*.astro/**'],
  rules: {
    // The Astro formatter controls embedded script layout.
    'style/brace-style': 'off',
    'style/operator-linebreak': 'off',
    'antfu/if-newline': 'off',
    'antfu/curly': 'off',
    'style/quote-props': 'off',
  },
}, {
  files: ['tests/**'],
  rules: {
    // Tests are ES modules run once by node:test; inline patterns read better next to their assertions.
    'antfu/no-top-level-await': 'off',
    'e18e/prefer-static-regex': 'off',
  },
})

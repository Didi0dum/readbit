import { defineConfig } from 'wxt';

export default defineConfig({
  imports: false,
  vite: () => ({
    build: { modulePreload: { polyfill: false } },
  }),
  manifest: ({ browser }) => {
    const manifest = {
      name: 'Readbit',
      description: 'How long the article on this page takes to read, at your own speed.',
      permissions: ['storage'],
    };

    if (browser === 'firefox') {
      manifest.browser_specific_settings = {
        gecko: {
          id: 'readbit@didi0dum',
          strict_min_version: '140.0',
          data_collection_permissions: { required: ['none'] },
        },
      };
    }

    return manifest;
  },
});

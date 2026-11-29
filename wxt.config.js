import { defineConfig } from 'wxt';

export default defineConfig({
  imports: false,
  manifest: ({ browser }) => {
    const manifest = {
      name: 'Readbit',
      description: 'How long the article on this page takes to read, at your own speed.',
      permissions: ['storage'],
    };

    // Firefox-only key; Chrome warns about it as unrecognized.
    if (browser === 'firefox') {
      manifest.browser_specific_settings = {
        gecko: {
          id: 'readbit@didi0dum',
          data_collection_permissions: { required: ['none'] },
        },
      };
    }

    return manifest;
  },
});

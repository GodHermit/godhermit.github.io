const { readdirSync } = require('fs');
const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: process.env.PAGES_BASE_PATH,
  images: {
    loader: 'custom',
    loaderFile: './src/app/image.ts',
  },
};

// With `output: 'export'`, `next dev` takes /anything for a language it was not told about
// and shows an error. Sent to an address that no route matches, it gets the 404 page.
// The build has no use for this: there Cloudflare serves the exported 404.html.
if (process.env.NODE_ENV === 'development') {
  const locales = readdirSync('./src/messages').map(f => f.split('.')[0]);
  nextConfig.rewrites = async () => [
    {
      source: `/:missing((?!(?:${locales.join('|')})$)[^/]+)`,
      destination: '/page/not/found/:missing',
    },
  ];
}

module.exports = withNextIntl(nextConfig);

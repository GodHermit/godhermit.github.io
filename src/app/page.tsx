import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = () => pageMetadata('en');

/**
 * The bare domain. `redirect()` would export an empty page that only a browser with
 * JavaScript can leave: no title and no tags for whoever previews or indexes the link.
 * This one carries the English tags and sends people on by itself.
 */
export default function Page() {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0;url=en" />
      </head>
      <body style={{ background: '#e8dfd2' }}>
        <a href="en" style={{ color: '#171514' }}>
          Oleh Proidakov
        </a>
      </body>
    </html>
  );
}

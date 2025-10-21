/**
 * @type {import('next').NextConfig}
 *
 * This configuration enables the experimental app directory in
 * Next.js so that the `app/` folder (containing `page.tsx`,
 * `layout.tsx`, and nested routes like `structure/page.tsx` and
 * `contact/page.tsx`) functions correctly. Without this file,
 * Next.js may default to the `pages/` directory and ignore
 * routes defined under `app/`, resulting in 404 errors for
 * subpages like `/structure` and `/contact`. See
 * https://nextjs.org/docs/app for details.
 */
const nextConfig = {
  };

module.exports = nextConfig;
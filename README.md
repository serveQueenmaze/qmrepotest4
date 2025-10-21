[README.md](https://github.com/user-attachments/files/23028516/README.md)
# Queen Maze Website

## Overview
Queen Maze is a refined digital experience built with Next.js 14 (App Router) and styled with Tailwind CSS. It presents a luxurious portrayal of power dynamics through pages such as **Home**, **Structure**, **Empire**, **Reverie**, and **Kneel** (contact form). The aesthetic draws inspiration from Noir Opulence, with golden accents and dark backgrounds.

## Running Locally
1. **Install Node.js 20 or later** (this project is tested with Node 20).
2. Install dependencies:
   ```
   npm install
   ```
3. Run a development server:
   ```
   npm run dev
   ```
   This starts the site at `http://localhost:3000`.

4. To create a production build:
   ```
   npm run build
   npm start
   ```
   Netlify uses these commands during deployment.

## Deployment to Netlify
- Create a new site in Netlify and select “Import from Git”.
- Use the following build settings if not auto‑detected:
  - **Build command:** `npm run build`
  - **Publish directory:** `.next`
- Ensure your site’s Node version is set to **20** in environment variables or the Netlify UI.
- A `netlify.toml` file is included to configure the official Next.js plugin.

## Adding Your Images
Custom images live in the `public/assets` folder (create it if it does not exist):
- Place your hero image at `public/assets/hero/hero.jpg`.
- Place your Reverie gallery images at `public/assets/reverie/reverie-01.jpg` through `public/assets/reverie/reverie-09.jpg`.
- Use lowercase file names and the `.jpg` extension for consistency.

## Project Structure
- `app/` – Contains top-level routes using Next.js App Router (`page.tsx`, `layout.tsx`, etc.).
- `app/reverie/` – The Chamber of Reverie page (draggable collage on desktop, swipeable carousel on mobile).
- `app/structure/` – The Structure page explaining Queen Maze’s philosophy.
- `app/contact/` – The Kneel page with the contact form.
- `tailwind.config.js` – Tailwind configuration; extends the default theme with Noir Opulence variables.
- `postcss.config.js` – PostCSS setup.
- `tsconfig.json` – Minimal TypeScript configuration for Next.js.

## Styling and Fonts
The site uses **Cinzel Decorative** for headings and **Manrope** for body text. Gold colours and subtle fades are defined in CSS variables within the global stylesheet.

## Troubleshooting
- If Netlify’s build fails due to missing TypeScript dependencies, ensure your `package.json` includes `typescript`, `@types/react`, and `@types/node` in `devDependencies` (already present in this repository).
- Pin the Node version to **20** on Netlify (Environment variables → Node Version).
- Remove any leftover `experimental.appDir` flags from `next.config.js`.

## License
This project is intended for personal use and demonstration; no license is provided.

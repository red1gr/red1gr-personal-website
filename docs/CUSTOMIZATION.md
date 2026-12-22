# Customization guide

This guide explains how to use this project as a template for your own profile
page.

## 1. Create your copy

1. Fork or clone this repository.
2. Rename the repository if you want a different GitHub Pages URL.
3. Open a terminal in the project directory.
4. Install the required Node.js version and dependencies:

```bash
nvm use
npm install
```

If `nvm` is not available, install Node.js 20.19 or newer (22 is recommended).

## 2. Replace your name

Set the display name in `src/config.js`. It is used on the page and in the chess game:

```js
export const NAME = "YOUR NAME";
```

Then update the personal page metadata in `index.html`:

```html
<meta name="description" content="YOUR NAME - personal page with a live discord status." />
<meta property="og:title" content="YOUR NAME" />
<meta property="og:description" content="Personal page with live Discord presence and GitHub activity." />
<title>YOUR NAME</title>
```

Replace `YOUR NAME` with the name or username you want visitors to see.

## 3. Add your Discord presence

The page uses [Lanyard](https://github.com/Phineas/lanyard) to read Discord
presence.

1. Join the [Lanyard Discord server](https://discord.gg/lanyard).
2. In Discord, enable **User Settings > Advanced > Developer Mode**.
3. Right-click your profile and choose **Copy User ID**.
4. Replace the ID in `src/config.js`:

```js
export const DISCORD_ID = "YOUR_DISCORD_USER_ID";
```

The status badge supports online, idle, do not disturb and offline states.

If the Discord API does not return your presence, verify that you joined the
Lanyard server and that the Discord user ID is correct.

## 4. Add your GitHub account

Replace the usernames in `src/config.js`:

```js
export const GITHUB_USER = "YOUR_GITHUB_USERNAME";
export const X_USER = "YOUR_X_USERNAME";
```

The GitHub profile and the three most starred non-fork repositories are
loaded automatically. Yukio's answers are in `src/components/Yukio.jsx`, and its
image is `public/yukio.webp`. Replace `public/og.png` with your own social preview. The public API permits 60 unauthenticated requests per
hour. The page refreshes GitHub data every five minutes.

## 5. Update the project details

Update `package.json` with your repository and website information:

```json
{
  "name": "your-name.dev",
  "author": "YOUR NAME",
  "homepage": "https://your-name.example",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY.git"
  },
  "bugs": {
    "url": "https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY/issues"
  }
}
```

You can also update `index.html` with a real `og:url` value once your website
has a public URL.

## 6. Run and verify

Start the local server:

```bash
npm run dev
```

Open `http://localhost:5173` and verify:

- Your name and profile picture are displayed.
- Your Discord status updates in the badge.
- Your GitHub profile link works.
- Your repositories are shown and contain the expected names.
- The layout works in both light and dark themes.

Before publishing:

```bash
npm run check
npm run preview
```

The production build is written to `dist/`.

## Deployment

The `dist/` directory is fully static and can be deployed to GitHub Pages,
Cloudflare Pages, Netlify, Vercel or another static web host.

For a GitHub Pages project URL such as
`https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY/`, set the Vite base in
`vite.config.js`:

```js
export default defineConfig({
  base: "/YOUR_REPOSITORY/",
  plugins: [react()],
});
```

Files in `public/` are referenced from the root (`/yukio.webp`, `/stockfish/...`), so prefix those paths with
`import.meta.env.BASE_URL` when you use a sub-path.

For a custom domain or a GitHub Pages user site such as
`https://YOUR_GITHUB_USERNAME.github.io/`, leave `base` as its default value.

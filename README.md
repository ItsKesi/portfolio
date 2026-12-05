# Kesi’s portfolio

This is my portfolio. It has my Python projects, a portrait drawn with text and a small gravity experiment made with React.

## Open the site

Open `portfolio/preview.html` in your browser for a quick look. To work on the React source, use Node.js 22.12 or later and run these commands from this folder.

```powershell
cd portfolio
npm ci
npm run dev
```

Open the address that Vite prints.

## Make changes

The project descriptions and GitHub links are in `portfolio/src/projects.js`. The home page, about section and playground are in `portfolio/src/App.jsx`. The sculpture and gravity graphics are drawn in `portfolio/src/Visuals.jsx`.

Use the buttons by the portrait to switch between ASCII and dots. The footer has a motion switch. The site also follows your device’s motion setting when it first opens.

## Make a new build

Run these commands inside the `portfolio` folder.

```powershell
npm run build
node scripts/make-preview.mjs
```

The files for hosting are in `dist`. The second command refreshes `preview.html`.

## What inspired it

The portrait came from a Pinterest clip that turns an image into text. Pinterest showed a sign up prompt during playback. [Pinterest clip](https://uk.pinterest.com/pin/268175352808812751/)

Igor’s site gave me the idea of having a separate place to try out visual effects. Dennis Snellenberg’s site has simple navigation and makes the projects easy to find. Bruno Simon’s portfolio made me think about what visitors could play with on this site. [Made by Igor](https://www.madebyigor.com/) · [Dennis Snellenberg](https://dennissnellenberg.com/) · [Bruno Simon](https://bruno-simon.com/)

The artwork starts with an AI generated image of an imaginary marble bust lit from one side. The file is `portfolio/public/assets/sculpture.webp`. The project cards use illustrations of what each app does.

The site uses Barlow Condensed, DM Sans and IBM Plex Mono from Google Fonts. Your browser uses local fonts if it can’t load them.

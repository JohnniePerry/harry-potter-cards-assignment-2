# Perry’s Wizarding Archive

**Johnnie Perry · WDD335 · Week 5 Assignment 2**

A Next.js app that displays 12 featured Harry Potter characters using live API data.

## From Figma to code

I started with a wireframe to plan where the portrait, name, house, gender, and species would appear. I then built a high-fidelity Figma design with a purple background, gold headings, and parchment details. In Next.js, I translated that design into a reusable `Card` component with Irish Grover for the archive title, Goblin One for the character names, and a CSS grain overlay on both halves of each card. Tailwind CSS adjusts the grid for different screen sizes.

## Live API data

`CardList.jsx` uses Axios on the server to request character data from the [Harry Potter API](https://hp-api.onrender.com/api/characters). It selects the same 12 characters shown in my Figma design and uses `.map()` to render one card per selected character. Cards show fallback text for missing portraits or details, and the page shows an error message if the request fails.

## Run locally

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` to check the production build.

## Deployment

The `main` branch preserves the Assignment 1 shell. The `week5-assignment-2` branch contains the finished archive for a separate Vercel deployment.
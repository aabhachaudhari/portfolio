# Aabha Chaudhari — Portfolio

Personal portfolio of **Aabha Chaudhari**, Computer Science Engineering student at Pimpri Chinchwad College of Engineering, Pune (Class of 2027), focused on LLM applications, retrieval systems and explainable machine learning.

The site features **MarketAI**, an independent research project and application for predicting digital-marketing campaign conversion from pre-launch information, explained with SHAP.

## Stack

- [React 18](https://react.dev) + [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Lucide](https://lucide.dev) icons
- Self-hosted fonts via [Fontsource](https://fontsource.org): Fraunces, Inter, JetBrains Mono
- No backend, no tracking, no paid services

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install      # install dependencies (first time only)
npm run dev      # start a local server at http://localhost:5173
npm run build    # build the production site into dist/
```

## Updating content

All text on the site lives in **`src/data/content.js`**. Edit a project, skill or description there and the page updates — no design code needs to change.

| To change… | Edit |
|---|---|
| Any text, project, skill, link | `src/data/content.js` |
| Downloadable résumé | replace `public/Aabha_Chaudhari_Resume.pdf` (keep the file name) |
| Screenshots | `public/images/` |
| Colours and fonts | `src/index.css` |

## Structure

```text
src/
├── data/content.js        all site content
├── components/
│   ├── Nav.jsx            top navigation, theme toggle
│   ├── Hero.jsx           name, headline, pipeline figure
│   ├── About.jsx
│   ├── MarketAI.jsx       featured project + app screenshots
│   ├── Research.jsx       research paper section and figures
│   ├── Projects.jsx       other projects
│   ├── Sections.jsx       skills, experience, education, contact, footer
│   └── ui.jsx             shared building blocks
├── App.jsx
├── main.jsx
└── index.css
public/                    résumé, images, favicon, social preview
```

## Deployment

Deployed on [Vercel](https://vercel.com) (free Hobby plan). Vercel detects Vite automatically: build command `npm run build`, output directory `dist`. Every push to `main` redeploys the site.

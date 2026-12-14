# Ziggloom

An editable Next.js App Router project for the Ziggloom agency website. Each page has a React source file. The text, layouts, interactive components, styles and images are in this repository. The build runs from these sources and produces the deployable site in `out/`.

## Run locally

Use Node.js 22 LTS and npm. In the folder containing `package.json`, run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Edits appear as you save. Run `npm run build` before opening a pull request. It builds each route and checks its output and local media references.

## Where to edit

| Change | Starting file |
| --- | --- |
| Homepage section order and page title | `app/page.jsx` |
| Homepage hero, headings and buttons | `sections/HomeHero.jsx` |
| Agency contact settings and tagline | `content/Agency.json` |
| Menu links and mobile navigation | `content/Navigation.json`, `components/HeaderBar.jsx` |
| Service list and detailed service pages | `content/Services.json`, `app/services/`, `sections/Services*.jsx` |
| Prices and plan options | `content/*Modes.json`, `components/PricingPanel.jsx`. Review matching amounts in editorial text as well. |
| Work samples and case studies | `content/PortfolioItems.json`, `sections/PortfolioCards.jsx`, `app/portfolio/` |
| Articles | `app/blog/<article>/page.jsx`. Add a link to the new article in the blog listing. |
| Hero smoke and page transitions | `components/SmokeCanvas.jsx`, `components/SiteInteractions.jsx` |
| Enquiry form and call requests | `components/ContactForm.jsx`, `components/CalEmbed.jsx` |
| Colours, typography and spacing | `styles/theme.css`, `styles/fonts.css`, `styles/identity.css`. Tailwind also compiles new utilities in your JSX. |
| Logos, fonts, video and project images | `public/`. For example, `public/media/clip.mp4` is served as `/media/clip.mp4`. |

To add a page, create `app/your-page/page.jsx` with a default React component, then add the route to the relevant navigation or listing. The root layout loads the shared styles, guide and transitions. Import the shared header and footer for a marketing page, following `app/page.jsx`.

## Portfolio

Original reference media is preserved outside the deployable site in `reference/`. The first entry in `content/PortfolioItems.json` is featured on the homepage. To add work, include a unique ID, project name, category, service, market, description, verified live URL, a cover image and thumbnail. Add a matching `app/portfolio/<id>/page.jsx` with the approved scope. The project list and navigation count use the same data. The old boutique path forwards visitors to the portfolio.

The Phone Cart project credits Shopify design and development. Storefront screenshots, campaign art and product imagery are from [The Phone Cart](https://www.thephonecart.com/). Check current offers on the live store. The screenshots show the store at the time of capture.

## Build and publish

Run `npm ci` and `npm run build` before pushing. The production checks cover exported routes, local media, internal links and project destinations. Use the static `out/` directory at your host’s domain root. The GitHub Actions workflow checks the build. Publishing requires a host configured for the export.

## Contact

The enquiry form opens a draft in the visitor’s email app. Call requests work by email until a calendar provider is connected. Set the contact address in `content/Agency.json` and keep the privacy page in sync. Check pricing, service commitments and editorial content before a public campaign.

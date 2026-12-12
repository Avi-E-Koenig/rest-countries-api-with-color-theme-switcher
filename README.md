# Frontend Mentor - REST Countries API with color theme switcher solution

This is a solution to the [REST Countries API with color theme switcher challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rest-countries-api-with-color-theme-switcher-5cacc469fec04111f7b848ca). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [Component breakdown](#component-breakdown)
  - [Where the state lives](#where-the-state-lives)
  - [Routing and hosting](#routing-and-hosting)
  - [How the CSS is organised](#how-the-css-is-organised)
  - [Keyboard and screen reader behaviour](#keyboard-and-screen-reader-behaviour)
  - [Where I changed the design](#where-i-changed-the-design)
  - [What tripped me up](#what-tripped-me-up)
  - [What I learned](#what-i-learned)
  - [Checks](#checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A browser for the 250 countries in the challenge's bundled [`data.json`](./public/data.json) (the app calls no live API): search by name, filter by region, open a country for its details, and walk from neighbour to neighbour, in a light or dark theme. Built in React as the fourth project of Frontend Mentor's JavaScript frameworks and libraries path, the one about routing. The search and the region live in the URL, so a reload, a shared link or Back always shows the same list.

### The challenge

Users should be able to:

- See all countries from the data on the homepage
- Search for a country using an `input` field
- Filter countries by region
- Click on a country to see more detailed information on a separate page
- Click through to the border countries on the detail page
- Toggle the color scheme between light and dark mode

### Screenshot

![The homepage at 1440px in the light theme: a search field, the open "Filter by Region" list with Africa, America, Asia, Europe and Oceania, and a four-column grid of country cards with flag, population, region and capital](./screenshots/desktop.jpg)

<img src="./screenshots/mobile.jpg" alt="Belgium's page on a 375px phone in the dark theme: a Back button, the flag, the country's facts in one column and links to its border countries" width="375">

### Links

- Solution URL: [My solution on Frontend Mentor](https://www.frontendmentor.io/solutions/rest-countries-in-react-ts-filters-in-the-url-custom-listbox-HJoP6Nqdd2)
- Repository URL: [github.com/Avi-E-Koenig/rest-countries-api-with-color-theme-switcher](https://github.com/Avi-E-Koenig/rest-countries-api-with-color-theme-switcher)
- Live Site URL: [rest-countries-api-with-color-theme-nu.vercel.app](https://rest-countries-api-with-color-theme-nu.vercel.app/)

## My process

Colours, type, spacing and icons come from the Figma file. The build was pixel-compared with its twelve frames: both pages, both themes, at 375px, 768px and 1440px.

### Built with

- React 19 and TypeScript (strict), built with Vite
- React Router 8, the only runtime dependency besides React and the font
- Plain CSS: one stylesheet imported per component, BEM class names, design tokens as custom properties, `light-dark()` for the themes
- Vitest and Testing Library (51 tests, most of them through the real routes)
- oxlint, Stylelint (standard config) and Prettier
- Nunito Sans, self-hosted through Fontsource as a variable font
- Vercel

### Running it locally

```bash
npm ci
npm run dev      # Vite dev server
npm test         # Vitest
npm run build    # tsc -b, then vite build into dist/
```

### Component breakdown

```text
Layout                     fetches the data once; loading, error + retry; focus and scroll on navigation
├─ Header                  site title
│  └─ ThemeToggle
└─ <Outlet>                the pages, which receive the loaded countries
   ├─ HomePage             reads and writes ?search= and ?region=
   │  ├─ SearchField
   │  ├─ RegionFilter      the custom listbox
   │  └─ CountryCard ×n
   ├─ CountryPage          /country/:code
   │  ├─ BackButton
   │  ├─ CountryFacts
   │  └─ BorderCountries
   └─ NotFoundPage         unknown paths and unknown country codes
```

- `Fact` is one "Label: value" line of a description list, shared by the cards and the country page.
- The parts worth reusing are hooks: [`useCountries`](./src/hooks/useCountries.ts) (the request), [`useTheme`](./src/hooks/useTheme.ts), [`useFocusOnNavigation`](./src/hooks/useFocusOnNavigation.ts). The filtering is a pure function in [`src/countries.ts`](./src/countries.ts).

### Where the state lives

| State             | Lives in                            | Why                                                                          |
| ----------------- | ----------------------------------- | ---------------------------------------------------------------------------- |
| Countries         | `Layout`, passed through the outlet | one request for the whole visit; two pages don't need a context of their own |
| Search and region | the URL                             | survives a reload, can be shared, and Back restores it without extra code    |
| Text being typed  | `SearchField`                       | the URL follows after a 200ms pause                                          |
| Theme             | `useTheme` + `localStorage`         | the system setting decides until the visitor picks one                       |

The request is one value with three shapes (`loading`, `error`, `ready` with the countries), so "loaded but also failed" can't be expressed.

### Routing and hosting

- **Real URLs** such as `/country/BEL`, using the same `alpha3Code` the data uses for borders. Lower case works too.
- **A host that knows about the routes.** With client-side routing the server has no file for `/country/BEL`, so [`vercel.json`](./vercel.json) answers every path with `index.html`. GitHub Pages can't do that without a 404 workaround, which is why this project isn't there.
- **The app has to own "not found"**, since the server no longer can: unknown paths and unknown codes get their own page.
- **Filtering replaces the history entry** instead of adding one, so Back leaves the list rather than undoing letters.

### How the CSS is organised

- [`src/styles/global.css`](./src/styles/global.css) holds the tokens, a small reset and the focus ring. Each component imports its own stylesheet, named with BEM after the component.
- **Both themes are one set of tokens.** `--color-surface: light-dark(#fff, #2b3844)` picks a side from `color-scheme`, so no component has a dark variant.
- **No flash of the wrong theme:** with no stored choice, CSS follows the system on its own. A stored choice is applied by a short inline script before the first paint.
- Mobile first, with breakpoints at 48em, 64em and 80em. The card grid needs no breakpoints for its columns: `repeat(auto-fill, minmax(min(100%, 264px), 264px))`.

### Keyboard and screen reader behaviour

- **The region filter** follows the ARIA [select-only combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) pattern: arrows, Home, End, first letters, Enter or Space to choose, Escape to close. One deliberate difference: Tab closes the list _without_ choosing, so tabbing past it never filters by accident.
- **Each card is one tab stop.** The country name is the link, and its `::after` covers the card.
- **Focus follows navigation.** A new page gets focus on its heading. Back returns focus to the card or border link that was followed, so nobody starts again at the top of 250 cards.
- **The number of results is announced** politely as the list changes, and every page sets its own title.

### Where I changed the design

- **Search placeholder and icon (light theme):** the design's `#808080` is 3.95:1 on white. `#757575` is 4.6:1 and passes WCAG AA.
- **"All regions"** is added to the filter's list once a region is chosen; the design has no way back to the full list.
- **Wide flags aren't cropped** on the country page. They keep their shape inside the design's frame. Nepal's flag, which isn't a rectangle, is never cropped.
- **The order is the data's** (alphabetical); the design starts with Germany and the United States. Figures differ too, because the supplied data is newer.

### What tripped me up

**China pushed the page 280px too wide.** The design shows three border countries. China has sixteen, and at 1024px their row refused to wrap because `560fr 598fr` grid columns don't shrink below their content. `minmax(0, 560fr) minmax(0, 598fr)` fixed it. I only saw it because I tested the records with the longest names and the most borders instead of Belgium.

**The search field can't simply mirror the URL.** Safari blocks pages that update the URL on every keystroke, so the URL lags behind the typing. If the field then copied the URL back, it would delete the letters typed in between. `SearchField` keeps its own text, remembers what it last sent, and takes over the URL's value only when somebody else changed it (Back, or the site title).

**`/robots.txt` was an HTML page.** The rewrite that makes deep links work answers every missing file with the app, and Lighthouse found 34 "errors" in it. A real `robots.txt` solved it.

### What I learned

**Putting filters in the URL removes code.** There is no "restore the filters" logic anywhere: Back changes the URL, and the list is computed from it.

```ts
const search = params.get('search') ?? '';
const region = regions.find(({ value }) => value === params.get('region'))?.value ?? '';
const results = filterCountries(countries, search, region);
```

**A client-side page change is silent.** The browser doesn't move focus, reset the scroll position or announce anything, so a single-page app has to do all three itself.

### Checks

- Pixel comparison with the twelve Figma frames, fed with the design's sample countries: 0.8% to 3.7% of pixels differ, mostly text anti-aliasing and newer flag artwork.
- axe-core: no violations on the live site at 375px and 1440px in both themes, for the list, the open filter, no results, a country, a country with missing data, and the not-found page.
- Chromium, Firefox and WebKit on the live site: keyboard order, fast typing, choosing a region by keyboard, scroll and focus after Back, reloading a country page, the stored theme, and retrying after a failed request.
- A scripted run with the Orca screen reader (Linux, Chromium) through search, filter, a country page and Back, checking what it says at each step. It found that Orca never spoke the result count inside `role="status"`; a plain `aria-live` region fixed that.
- No sideways scrolling from 320px to 1920px, also with 200% text.
- Lighthouse on the live site: performance 93 to 95 on mobile and 100 on desktop; accessibility, best practices and SEO 100.

### Continued development

- Ship a smaller data file for the list. The cards use five fields of a 404 KB file (65 KB compressed).
- Rebuild it with server rendering to compare the first load: today the list appears only after the script and the data arrive.
- Search alternative names too, so "UK" or "Holland" find their country.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose React Router with Vercel, the custom listbox, the component split with the filters in the URL, and following Figma where it differs from the JPGs. Claude imported the Figma file, read the values from it, and drafted the components, styles, tests and this README.
- Scripted checks compared the build with the Figma frames, ran axe-core, swept the screen sizes, and ran the flows above in three browser engines.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)

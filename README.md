# Love Point Cafe website

Responsive cafe website built with React, Vite, Tailwind CSS, and React Router.
Visitors can browse the menu and gallery, read guest reviews, find the cafe, or
start an order conversation in WhatsApp.

## Run locally

```bash
npm install
npm run dev
```

## Checks and production build

```bash
npm run lint
npm run build
npm run preview
```

The production files are written to `dist/`. Configure the hosting provider to
serve `index.html` for client-side routes such as `/menu` and `/contact`.

## Update cafe information

- Edit `src/data/cafeInfo.js` to update the phone number, WhatsApp number,
  address, Maps listing, opening hours, and social profile URLs. Opening hours
  are shown across the site and in the cafe helper.
- Edit `src/data/menuData.js` to update the featured menu items used on the
  Home, Gallery, and cafe helper. Edit `src/data/fullMenuData.js` to update
  menu categories, items, and prices shown on the Menu page.
- Replace `public/cafe-menu-2083.pdf` to update the full menu PDF shown on the
  Menu page.
- Menu and gallery images are for visual reference. Replace them with cafe
  photos you own or have permission to use when available.
- Home page review highlights are static summaries; visitors can open Google
  Maps to write a review. Live review cards require the Google Places API and a
  billing-enabled key.
- The Home hero photo is `public/images/love-point-cafe-hero.jpg`. Keep the
  visible photographer credit unless you replace it with a photo you own.

Orders are sent to WhatsApp with a prefilled message; the site does not process
payments or store orders.

The floating cafe helper uses local FAQ-style matching against the menu and
cafe details. It is not a generative AI service; chat messages are not sent to
an AI provider or stored. Update `src/components/ChatWidget.jsx` to change its
supported questions and answers. Social icons are not clickable until profile
URLs are added to `src/data/cafeInfo.js`.
"# lovepointcafewebsite" 

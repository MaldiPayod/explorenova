# ExploreNova

A redesigned, single-page website about Novaliches, Quezon City.
Made by group **NovaYan!** for the **CC101 - Introduction to Computing** Final Project, Quezon City University.

- **Live site:** https://maldipayod.github.io/explorenova/
- **Prototype (Canva):** https://canva.link/48kwg5fx1vn6eok
- **Reference website:** https://novalichesqc.com

## How to run
Open `index.html` in a browser (keep the `css/`, `js/`, and `images/` folders beside it), or visit the live site above.

## Members and contributions
| Member | Contribution | Files |
|---|---|---|
| Payod, Melody (Leader) | Prototype, repo, merging, final testing, `index.html`, colors and fonts | `index.html`, `css/base.css` |
| Aragon, Derk Asi | Navbar, home, about/history, dark mode, back-to-top | `css/navbar.css`, `js/theme.js` |
| Bandola, Christian Glen | Barangay sections, combined population, video | `css/about.css`, `js/about.js` |
| Garcia, Terence John | Landmarks (cards, pictures, info) | `css/landmarks.css`, `js/landmarks.js` |
| Noguet, Janaiah Alexa | Businesses (search, filter), shared pop-up | `css/businesses.css`, `js/businesses.js`, `css/modal.css`, `js/modal.js` |
| Palmiano, Krischnan Kurt | Contact form validation, footer | `css/contact.css`, `js/contact.js`, `css/footer.css` |

## Problems found in the original website
- Outdated color palette and CSS design
- Disorganized content, especially in the About section
- Population stats only covered Novaliches Proper and were outdated
- YouTube videos played automatically and were not connected to the page
- Confusing navbar with dropdowns
- Very outdated business list, with services that no longer exist
- Every business had its own webpage, with inconsistent designs and extra loading time
- No contact section or way to send inquiries

## What we added
- **Landmarks section:** at least 5 famous places with pictures, short info, and cards
- **Pop-up screens (modals):** shows the info, location, and contact of a landmark or business without leaving the page
- **4 barangay sections:** Gulod, San Bartolome, Novaliches Proper, and Sta. Monica, each in its own clear block
- **Combined population stat:** the total population of the three barangays, computed with JavaScript
- **Our own business directory:** at least 5 new businesses, with **search** and **category filter**
- **Contact form** with JavaScript validation (name, email, message)
- **Dark mode / light mode** toggle that remembers the user's choice
- **Hamburger menu** for mobile, and a **back-to-top** button
- **Footer** with copyright and credits

## What we removed
- Apartment Rental link (it belongs under Businesses and the original linked to an outside site)
- Businesses dropdown in the navbar
- Outdated and unrelated business links
- Autoplay of YouTube videos
- Separate webpages for each business

## What we improved
- **Design:** modern color palette, consistent fonts, and a responsive layout
- **Navigation:** simple anchor links that scroll to each section on the same page
- **Content:** organized into clear sections instead of long blocks of text
- **Video:** one video that plays only when clicked
- **Performance:** single page with fewer HTML files and less loading time
- **Business info:** consistent pop-ups instead of inconsistent separate pages

## Course concepts applied
- **Website development:** HTML, CSS, JavaScript, responsive design
- **Program development:** data arrays, loops, event handling, form validation
- **Networking:** hosting the site on GitHub Pages (server, domain, HTTP)
- **Ethical concepts:** citing sources, crediting the original website, images, and video

## Folder structure
```
explorenova/
├── index.html
├── README.md
├── css/   base, navbar, about, landmarks, businesses, modal, contact, footer
├── js/    theme, about, landmarks, businesses, modal, contact
└── images/  logo, hero, landmarks, barangays, businesses
```

## Credits and sources
- Reference website: https://novalichesqc.com
- Video: https://youtu.be/CL4-GEwyDPM 
- Images: added in the Photo Source feature
- Population data: verified by 2024 Consensus
- Business details: verified via Google Maps

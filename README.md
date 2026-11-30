# Sample International Education Consultancy, Budhabare

Static, Netlify-ready **five-page** site (HTML/CSS/vanilla JS) with Decap CMS.

Pages: `index.html` (home), `destinations.html`, `services.html`, `process.html`, `contact.html`.

- **Primary action:** Book a counselling session (nav, hero, badge, every page's closing band, contact form, sticky mobile bar). **Secondary:** Call 984-2757425. WhatsApp appears only once a number is added in the CMS.
- **Look:** pine green, marigold and ivory; Fraunces display type with Manrope; arch-shaped photos (the airplane window); full-bleed photo hero and banners; words rise as you scroll; a route line and plane that fly as you scroll; destination explorer that changes the background photo; colour-wipe buttons with click ripple; custom cursor ring on desktop. All motion is switched off for visitors who prefer reduced motion.
- **Run locally:** `node tools/build-data.mjs && python3 -m http.server`, open http://localhost:8000 (add `?dev` to see owner to-do notes).
- **Edit content:** `content/*.json` (or `/admin` after the CMS setup in CMS.md), then `node tools/build-data.mjs`. Generated `data/*.js` are committed.
- **Deploy:** push to GitHub, connect the repo in Netlify (build command in `netlify.toml`). The enquiry form uses Netlify Forms (check the free-plan monthly cap).
- **Verified facts only** (Google Maps listing): name, Budhabare, Koshi Province 57200, plus code P3F2+X6, phone 984-2757425, Google rating 5.0 (4 reviews). The Sunday 6 AM status is shown as "please call to confirm", not as opening hours. The offer is not described as "free" because that was not confirmed.
- **Sample content, flagged on the page:** destinations, services, process steps. Confirm with the owner, then untick "sample" in the CMS.
- **Photos:** Unsplash stand-ins, tagged "Stock photo" and labelled in alt text. Photo loading was not tested in the build sandbox. Credits:

| Slot | Use | Unsplash page |
|---|---|---|
| hero | Home hero, contact banner | https://unsplash.com/photos/a-view-of-a-mountain-range-at-sunset-4cbU3OD1vSM |
| journey | Home photo band, process banner | https://unsplash.com/photos/airplanes-window-view-of-sky-during-golden-hour-oCdVtGFeDC0 |
| desk | Services banner | https://unsplash.com/photos/macbook-pro-on-white-wooden-desk-hhUx08PuYpc |
| room | Services arch photo | https://unsplash.com/photos/a-chair-and-desk-by-a-window-with-a-lamp-QWaV-Wp_GkQ |
| dest_australia | Australia | https://unsplash.com/photos/a-view-of-the-sydney-opera-house-from-the-water-I2jJd5mN07I |
| dest_canada | Canada | https://unsplash.com/photos/snow-covered-mountain-near-lake-during-daytime-LdCpEcMQgQI |
| dest_uk | United Kingdom | https://unsplash.com/photos/the-big-ben-clock-tower-towering-over-the-city-of-london-F3OlESK5EAM |
| dest_usa | United States | https://unsplash.com/photos/an-aerial-view-of-a-city-with-tall-buildings-sgPPm4y24Yc |
| dest_japan | Japan | https://unsplash.com/photos/the-sun-is-setting-behind-a-pagoda-with-a-mountain-in-the-background-j9g3L8EWVNQ |

## Still needed from the owner
Real office/team photos with alt text (then untick stock photos in the CMS); confirmed countries, services and process; years in operation and student numbers (hidden until supplied); real student stories with consent (section hidden until supplied); confirmed opening hours; WhatsApp number; social links; production domain; GitHub repository for the CMS (replace `OWNER/REPO` in `admin/config.yml`); `og-image.jpg` (1200x630).

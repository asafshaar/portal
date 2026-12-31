# shaarhq.com

A small dream-world portfolio. The visitor types a wish and an empty floating island fills up; below it are eight islands for things already built. The first opens the story in `dirot/story/`, the time cube's opens its own page, and the car opens https://cars.shaarhq.com (code in asafshaar/dirot-netanya). Static files, served by GitHub Pages from the root of `main`.

- `index.html`: the page in English, and `he/index.html` in Hebrew. Both share `dream/home.css` and `dream/home.js`; a change of words goes in both. Plain HTML, CSS and a little JavaScript, no build step
- `dream/share.js`: the Share button of each island. Each button carries its own words in `data-text`; a share is counted as `project_shared`
- `dream/`: pictures and fonts. `wish0.webp` to `wish8.webp` are the stages of the growing island
- `art/`: the Blender scenes behind the pictures (Python). To change them: `pip install bpy pillow fonttools brotli`, `mkdir -p art/build`, `python art/full.py`, then `python art/out.py`
- `logo.svg`, `logo-light.svg` (for dark backgrounds), `favicon.svg`, `apple-touch-icon.png`: the logo, a gate with a small glowing door (שער). The gate on the island is the same shape, `gate()` in `art/lib.py`
- `notify-hub/`: the Notify Hub page, https://shaarhq.com/notify-hub/ in English and `he/` in Hebrew, sharing `page.css` and `page.js` (Bricolage Grotesque, SIL Open Font License)
- `time-cube/`: the page about The time cube, https://shaarhq.com/time-cube/ in English and `he/` in Hebrew. The two pages share `page.css` and `page.js`; a change of words goes in both. The app itself is in asafshaar/nexus, and the look of the cube is copied from there. `icon.svg` is the app's icon: the shaarhq gate on one side of the cube
- `dirot/`: the page about apartments sold straight by their owners, https://shaarhq.com/dirot/, in Hebrew. It is reached from the story, which the first island opens. Both pages are open to search engines, like the site itself. The site itself is in asafshaar/dirot-netanya. It is a notice board: never call it brokerage (תיווך)
- `films/`: films that the apartments site plays on its welcome page, and `cars-he.mp4` and `cars-en.mp4`, the cars film as files for the cars site and for sending, and `dirot-mail.png`, the picture in its sign-in letter. Keep their names, because dirot.shaarhq.com points to them
- `dirot/story/`: a film of one minute, drawn in the page: Miriam tells about her apartment and Claire finds it. It is one film, `film.js`, and only the words at its top change with the language: the page itself is Hebrew and `en/` is English. Each scene is one entry in `SCENES`
- `cars/story/`: a film of about a minute for https://cars.shaarhq.com, on the same engine. It is one film, `film.js`, and only the words at its top change with the language: the page itself is Hebrew and `en/` is English. It tells: Naomi sells her little red car in a chat, by its licence plate, and Itai finds it. The plate is made up: no real one begins with 0. The car island on both home pages opens it, and so does a first visit to the cars site (`story` in asafshaar/dirot-netanya, `src/cars/index.js`). Its links back carry `story=seen`; keep that
- `tov/story/`: a film of about a minute for https://tov.shaarhq.com (code in asafshaar/kaplan), on the same engine, in Hebrew and in `en/`. It tells: the afternoon prayer is one short, Eliyahu reports it in a sentence, and Daniel sees it on the map and runs. It keeps that site's own rules: a full minyan is shown with no number, a protest is "unconfirmed", and nobody is seen on the map. Its island opens it on both home pages
- `dirot/who-pays/`: a second film on the same engine: which customers pay the large apartment sites, one lit window for each percent of income. Not linked from any page, `noindex` and out of the sitemap. Every number has its source on the last screen; check them again before sharing it in another year
- `dirot/comic/`: a comic about searching for an apartment, before and now, with the people of the film. Linked from `dirot/`; `noindex` and out of the sitemap too
- `worker/notify-hub-site.js`: Cloudflare Worker `notify-hub-site` on notifyhub.shaarhq.com. It redirects to the Notify Hub page and saves three forms (the wish on the home page, the Notify Hub contact form and the wishes from The time cube) in the D1 database `notify-hub-leads`. Pushing here does not deploy it.

- `stats.js` with `vendor/posthog.js`: counts visits with PostHog on every page. Each page names itself with `data-app`; keep the "We count visits" line on the page. Mark a link with `data-count` to count its presses. To stop counting a device of your own, open https://shaarhq.com/?count=no on it once (`?count=yes` undoes it). This covers these pages and The time cube
- `robots.txt`, `sitemap.xml`: for search engines. Add each new page to the sitemap

Every film is made in Hebrew and in English from the start: one `film.js`, with all of its words in `WORDS`, and a small page for each language. When Asaf asks for a film, it can also have narration (2026-12-31). It is off until the viewer turns it on, and speaks the language of the page.

To give a film narration: load `films/voice.js` before `film.js`, add `voice` (the name of the button) and `spoken` (one text for each scene) to each language in `WORDS`, and copy the lines with `teller` and the `#voice` button from `tov/story/`. The voice is the one in the viewer's own device, so nothing is stored. With no voice in that language the button does not show, and voices differ between devices. The film waits for the end of each sentence. A film without big words on the screen also passes `captions`, an empty element: the same `spoken` texts are written there one sentence at a time, with the voice or without it. A film saved as a file (mp4) needs a recording instead.

To add a project, copy one of the `<li>` blocks in the "Some wishes already came true" list, in both languages. The wide layout places eight islands as three, three and two in the middle; adjust the `.isles` columns in `dream/home.css` when the number changes.

The earlier gate page is in the history, at commit `66d0d31`.

Fonts: Caprasimo and Rubik (SIL Open Font License, see `dream/OFL.txt`).

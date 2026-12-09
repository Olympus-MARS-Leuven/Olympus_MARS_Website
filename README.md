# Olympus MARS website 

Website of Olympus MARS, the KU Leuven student team building a Mars rover for the European Rover Challenge 2027.
Plain HTML, CSS and a little JavaScript. There is nothing to install and nothing to build.

## Look at it on your computer
Open the folder in VS Code, right-click `index.html` and choose "Open with Live Server" (or "Go Live" at the bottom right).

## Where things are
- `index.html`, `team.html`, `partners.html`, `news.html`, `events.html`, `erc.html`, `join.html`, `privacy.html`, `404.html`: the pages
- `css/`: `base.css` (colours, fonts, menu, footer, buttons), one file per page, `fonts.css` (the fonts)
- `js/common.js`: phone menu and the things that hide themselves after a date; `js/erc.js`: the ERC task tiles
- `assets/`: pictures, logos and the fonts (hosted here, so visitors do not contact Google)

## Common edits
"Copy a whole block" means: from its first line (for example `<li class="card event-row">`) to the closing line with the same indentation (`</li>`). Copy less and the page breaks. Ctrl+Z undoes it.

- **Info-session banner and cards.** They hide themselves after the date in `data-hide-after="2026-12-14T22:00:00+01:00"`. That date appears in 12 places (the banner on every page, plus `news.html` and `events.html`). Search for `2026-12-14T22:00:00+01:00` with Ctrl+Shift+F and change every match; Ctrl+Shift+H replaces them all at once. Write it as year-month-day, a `T`, hour:minute:second, then `+01:00` in winter or `+02:00` in summer. A mistyped date never hides anything, so a typo cannot break a page. To remove the banner earlier, delete the `<a class="event-banner" ...>...</a>` block (and the comment above it) on each page.
- **A news story.** In `news.html`, follow the note under "Latest stories": hide the grey box and paste the ready-made list that the note holds.
- **An event.** In `events.html`, in the "What's next" list, copy one whole `<li class="card event-row">` block and change the picture, title, text, date, place and button link. Newest first.
- **ERC 2027 dates.** When they are published, replace "Dates to be announced" in `erc.html` (the orange strip) and in `events.html` (one place). The place shows "Kraków, Poland" in both pages (the ERC has been held there since 2024); change it only if another city is announced.
- **A team member.** In `team.html`, copy one `<li class="member">...</li>` line into the right group and change the initials, role and name.
- **A portrait.** Put a square picture (about 400 by 400 pixels, under 80 KB) in a new folder `assets/team/`, named like `first-last.jpg`. In that person's line, replace the initials inside `<span class="avatar" ...>` with `<img src="assets/team/first-last.jpg" width="400" height="400" alt="" loading="lazy">`.
- **A partner.** In `partners.html`, copy one whole `<li>...</li>` line in the partner list (for example the KU Leuven one). Put the logo in `assets/logos/` and change `src`, `width`, `height` (the picture's size in pixels), `alt` and the text under it. To make a partner card a link, change `<div class="card partner-card">` into `<a class="card partner-card" href="https://their-website" target="_blank" rel="noopener noreferrer">` and the closing `</div>` of that card (just before `</li>`) into `</a>`.
- **A picture inside an ERC task.** Put the picture (about 600 by 400 pixels, under 80 KB) in `assets/images/`. In `erc.html`, right after the `<div class="task-desc">...</div>` line of that task, add `<img class="task-pic" src="assets/images/task-name.jpg" width="600" height="400" alt="Say what the picture shows" loading="lazy">`. It only shows while the tile is open.
- **Colours.** The first lines of `css/base.css`. The text colour on orange buttons is `--on-orange` (white and bold, which passes the contrast rules).

The menu and footer are written into every page. If you change a link in the menu, change it on every page (search for the old text with Ctrl+Shift+F).

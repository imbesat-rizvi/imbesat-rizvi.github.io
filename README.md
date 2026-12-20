# Personal website (illuminated-manuscript style)

Plain HTML + CSS. No build step, no framework, no external fonts, scripts or trackers.

- `index.html`: all content. Sections are marked with comments.
  - News: copy an `<li>` inside `<ul class="dated">` (newest first).
  - Publications: copy a `<div class="entry">` block. Venue and links go in its `marginnote`.
  - Side notes: `<span class="sn-ref"></span><span class="sidenote">…</span>` (auto-numbered).
- `fonts/`: ET Book (MIT licence) and a Noto Nastaliq Urdu subset (SIL OFL), licences alongside.
  The Nastaliq file holds only the letters of the Urdu name, the two epigraphs (Turing and Dijkstra) and the watermark words, listed in `fonts/urdu-text.txt`: if you change
  the Urdu text, re-create it with `pyftsubset NotoNastaliqUrdu-Regular.ttf --text-file=urdu.txt --layout-features="*" --flavor=woff2`.
  A Noto Serif Devanagari subset (SIL OFL) carries the Hindi transliterations in the hashiya; its text is in `fonts/hindi-text.txt`, rebuilt the same way.
- `style.css`: layout, light/dark mode, phone layout (margin notes flow inline below 820px).
- `files/imbesat-rizvi-cv.pdf`: the CV (linked from the nav and contact line). Replace it with a newer PDF of the same name to update.
- `images/rizvi-pic.jpeg`: the portrait.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.

Preview: open `index.html` in a browser.
Deploy: replace the contents of the `imbesat-rizvi.github.io` repository with these files and push.

## Background
The class on `<html>` in `index.html` picks the background:
- `bg-words`: faint Nastaliq watermark of words for the work
- `bg-lattice`: faint, widely spaced girih star lattice (current)
- `bg-both`: both

The watermark words and their positions are in the `<div class="watermark">` block near the top of `index.html`.
`fonts/urdu-text.txt` lists every Urdu string on the page; the Nastaliq subset must be rebuilt from it
(with the full NotoNastaliqUrdu-Regular.ttf from github.com/notofonts/nastaliq) whenever Urdu text changes.

## Visit tracking

`analytics.js` (loaded in the page head) adds Google Analytics 4, with the same property and settings as the old site. It runs only on `imbesat-rizvi.github.io`, so local previews are never counted. To change the property, edit `GA_ID` in `analytics.js`; to remove tracking, delete the `<script src="analytics.js">` line from `index.html`.

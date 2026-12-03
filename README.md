# NOVERA Website — Working Launch Version

This is an updated static website starter for the existing `novera-website` GitHub Pages project.

## Files
- `index.html` — home page
- `about.html` — identity, mission and working vision
- `principles.html` — founding principles
- `work.html` — proposed programme areas
- `charter.html` — charter overview and downloads
- `contact.html` — participation status and safety notice
- `assets/css/style.css` — shared responsive styling
- `assets/js/main.js` — mobile navigation
- `../documents/` — editable and PDF copies of the working Founding Charter

## Design
Black `#080808` foundation, gold `#D6AD45`, burgundy `#651D32`, and silver accents. No white page backgrounds.

## Important implementation notes
- This is a static front-end site. It does **not** include authentication, a database, membership registration, report submission, confession recording, live statistics, or a private admin inbox.
- Those features require a secure backend and tested privacy/safeguarding processes. Do not add public forms for sensitive experiences until those systems and qualified response pathways exist.
- The contact page intentionally does not publish an unverified email address.
- Programme areas are described as intended areas of work, not as already operating services.
- The Charter is a working draft, not a legally adopted constitution or proof of legal registration.

## Publish with GitHub Pages
1. Download and unzip this package.
2. Open the existing `novera-website` repository.
3. Replace the old website files with the contents of the `website` folder (keep the `documents` folder available at the same relative path, or copy it into the repository root as described below).
4. For the charter download links to work in GitHub Pages, copy the `documents` folder into the repository root alongside `index.html`.
5. Commit the changes to the `main` branch.
6. Open the GitHub Pages URL and test every page on desktop and mobile.

Repository root should look like:
```
index.html
about.html
principles.html
work.html
charter.html
contact.html
assets/
documents/
  NOVERA_Founding_Charter_Working_Draft.pdf
  NOVERA_Founding_Charter_Working_Draft.docx
```

Do not publish until the founder has reviewed the wording and confirmed that the site accurately represents NOVERA's current status.

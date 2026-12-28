# Mohamed Mohamed Salah · Engineering portfolio

[Live portfolio](https://mohamedmsalah.github.io/mohameds-portfolio/)

GitHub Pages publishes the root of `main`. The site uses static HTML, CSS and browser JavaScript. It needs no application build, routing fallback or package installation. Use relative asset paths so project Pages hosting works.

## Content and behavior

- `index.html` contains the profile, experience, case studies, decisions, workflows and skills. Native disclosures keep technical details accessible without a diagram library.
- `css/engineering.css` extends the existing theme, layout and component styles. Check both themes before publishing.
- `js/main.js` manages navigation, theme, focus and the illustrative café comparison inside the Yalla 5roga dialog. The distances are fictional and the example makes no routing requests.
- `js/projects.js` supplies the filterable gallery and project dialogs. The Yalla 5roga dialog hosts the architecture study and supports direct links to #architecture, #meetup and #decisions. Use a null GitHub field for private work.
- `js/contact.js` prepares a message in the visitor’s email client. There is no server-side form submission.

## Updating case studies

Keep [courses and certificates](https://mohamedmsalah.github.io/mohameds-portfolio/#courses) aligned with the CV. Distinguish ongoing study from completed training, and verify certificate access in a signed-out browser before adding links.

Check [Smart Meetup](https://github.com/MohamedMSalah/yalla5roga/blob/main/docs/development/SMART_MEETUP_SEARCH.md) and the implementation before changing the diagrams. Geographic group ranking and personal travel estimates are separate. The Graphify figure summarizes selected source dependencies, not a live graph. Verify deployment details against current operations documentation. Keep private rules and infrastructure configuration out of this repository. Distinguish adapter availability from tested client behavior.

## Preview and verify

Run `python -m http.server 8000 --bind 127.0.0.1` and open the local root. Run `node --check` on each script. Format changed markup and styles with Prettier using a print width of 110. Use HTML Validate with its recommended and Prettier presets.

Check keyboard navigation, the drawer, both café choices, filters, project dialogs, section links and the CV. Test small screens down to 320 CSS pixels, reduced motion and both themes. Run an accessibility scan with all disclosures expanded. Inspect the staged paths and check for secrets before committing. After the Pages build finishes, check the published HTML, scripts, styles and downloadable CV against the release.

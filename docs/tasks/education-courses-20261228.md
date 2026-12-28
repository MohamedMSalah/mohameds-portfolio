# Education and training · 2026-12-28

Owner is Codex for the portfolio. Feature branch `feature/education-courses` starts at `28828b10069ca7a0dc3c296081b0f35e326d10ba`. One release owner integrates the branch through `integration/education-courses`.

The education section now lists four CV entries and distinguishes ongoing coursework, completed training and certificates. Static markup in `index.html` and responsive rules in `css/engineering.css` preserve the existing layout without adding scripts. `README.md` records how to maintain these entries. API, database, dependencies, configuration, migrations and Graphify are not applicable.

Local verification passed HTML Validate with the recommended and Prettier presets, whitespace checks and headless Chrome at 320, 390, 768, 1110 and 1440 pixels. The browser checks covered dates, providers, course count, navigation, horizontal overflow and axe WCAG A/AA checks at 390 and 1440 pixels. The certificate files require sign-in and are excluded. The downloadable CV remains unchanged.

Compare the integrated tree, repeat checks and publish through GitHub Pages from main. Check the published markup, stylesheet and course navigation. If the page fails, revert the release through a reviewed follow-up and verify Pages again.

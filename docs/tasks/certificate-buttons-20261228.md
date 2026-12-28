# Portfolio certificate access · 2026-12-28

Codex owns feature/certificate-buttons from 522cb63 and integration/certificate-buttons. The DEPI and Instant entries in index.html now link to their individual Drive viewers. css/engineering.css reuses the existing button component. Only the two certificate files have public link viewer access. No new dependencies, API, database, migrations, infrastructure or Graphify configuration.

The local signed-out browser opened the matching PDF and JPEG from the buttons. HTML Validate and Prettier passed, along with education navigation and overflow checks at five widths from 320 to 1440 pixels and axe checks at 390 and 1440. Check the integrated revision and merged main, then verify the deployed GitHub Pages files and both links. If either file is replaced or restricted, update its link and repeat signed-out checks.

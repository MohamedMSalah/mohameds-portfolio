# Education cards · 2026-12-28

Codex owns feature/education-cards from 3c025e7 and integration/education-cards. The degree, award and four training entries in index.html share the card layout in css/components.css. css/responsive.css switches to one column at 760px. css/engineering.css anchors each certificate action using flex alignment so longer text can wrap without overlapping it. Preserve the existing certificate URLs and course anchors.

Local HTML Validate, Prettier, keyboard-accessible links, visual inspection, and browser checks for card count, column count, overflow and bottom-right alignment passed at 320, 390, 760, 768, 1110 and 1440 pixels. Axe passed at 390 and 1440. Rerun after integration and main merge and verify the links signed out after Pages deployment. API, database, migrations, Graphify, configuration and dependencies are unaffected. No physical device test.

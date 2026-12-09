# Echo

Echo is a leadership reflection product alongside Resonance. It explores the
ideas, questions, and personal perspectives sparked by Open Mic conversations.
The product is not branded around an individual author. Credit each author on
their article and its listing; keep product messaging independent of authors.
The canonical collection lives at https://cxoopenmic.com/echo/; branded copies
are generated for CISO and CAIO. No articles are published yet.

Add supplied writeups to `entries.json`. Preserve the author's wording unless
an edit is requested. Each entry has `slug`, `status` (`draft` or `published`),
`title`, `subtitle`, `summary`, `author`, `date` (YYYY-MM-DD), optional
`community`, and `sections`. Each section has an optional `heading`, an array
of plain-text `paragraphs`, and optional plain-text `bullets`. HTML is escaped.
Drafts are excluded from generated pages. Publication is explicit via status.

From the parent workspace, rebuild all three checked-out sites:

```sh
node cxoopenmic/scripts/build-echo.mjs cxoopenmic/public 'CxO Open Mic'
node cxoopenmic/scripts/build-echo.mjs cisoopenmic/public 'CISO Open Mic'
node cxoopenmic/scripts/build-echo.mjs caioopenmic/public 'CAIO Open Mic'
node cxoopenmic/scripts/build-echo.mjs caioopenmic/pages 'CAIO Open Mic'
```

Commit generated pages with the source change in each site repository. If an
article is withdrawn or its slug changes, remove its old generated directory
from all three sites before deployment. The generator does not delete files.

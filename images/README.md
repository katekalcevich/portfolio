# Images

Every image on the site is WebP. Originals are PNGs or JPGs in `portfolio/source-screenshots/` (outside the site folder). Check NDA, privacy and transcript consent before adding anything new, and anonymize research sources and testers.

## Where each image is used

| Folder | Files | Used on |
|---|---|---|
| `thumbs/` | `01` Page Audits, `02` Participant screening, `04` AI Research Assistant, `babeleo`, `ace`, `ai-for-seniors` | Home page project list (720 wide) |
| `page-audits/` | `pa-overview`, `pa-audit-detail` | Page Audits |
| `screeners/` | `screeners-compare-before`, `screeners-compare-proposed`, `screeners-open-prototype` | Participant screening |
| `cara/` | `cara-answer-crop`, `cara-ask-crop`, `cara-sources-crop` | AI Research Assistant |
| `self-guided-research/` | `sg-setup-top`, `sg-task-top`, `sg-task-open`, `sg-welcome-card` | Self-guided research |
| `ontario-ca/` | `oca-homepage-final`, `oca-homepage-top`, `oca-mood-modern`, `oca-mood-vibrant` | Ontario.ca |
| `canada-post-workshop/` | `cp-desks`, `cp-wall-discuss`, `cp-wall-review` | Canada Post workshop |
| `personal/` | `babeleo`, `babeleo-home-crop`, `babeleo-conversation-crop`, `ai-for-seniors-poster` | Personal projects |
| `about/` | `kate-speaking` | Home page About |
| (top level) | `building-poster` | Home page building video poster |

## Adding or replacing an image
- Export WebP, about 1200 to 1600 px wide for case-study screenshots.
- Keep the file name if you are replacing one, so no page needs editing. Otherwise update the `src`, `width`, `height` and `alt` in the page.
- The numbered markers on the Cara and Screeners comparisons are positioned in percent over the image, so move them if you change the crop.
- Remove files the pages no longer use, so the site folder stays small.

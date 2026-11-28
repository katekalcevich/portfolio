# Kate Kalcevich portfolio

Plain HTML, one CSS file, one small JS file. No build step.

## Publish on GitHub Pages
1. Put everything in this folder at the top level of a GitHub repository.
2. Settings, Pages, Deploy from a branch, branch `main`, folder `/ (root)`.
3. All links are relative, so it also works under a project URL.

## Edit
- Text lives in the `.html` files. Case studies are in `work/`. `404.html` is the page-not-found page.
- Colours and sizes are variables at the top of `css/styles.css`. Case-study pages share that one file.
- `js/site.js` handles the door highlights, the building video and the obfuscated email address.

## Site structure
- `index.html` is the home page. It holds the work list, personal projects, About and Contact. There is no top navigation and no skip link.
- Each project has its own page under `work/`: Page Audits, Participant screening (`screeners.html`), AI Research Assistant (`cara.html`), Self-guided research, Ontario.ca and Canada Post workshop.
- Personal projects share `personal.html` (Babeleo, Ace and AI for Seniors).
- Every case study ends with a "Next project" box. It links to the next project and has a "Back to all work" link with a left arrow. The Canada Post page links on to Personal projects, which has "Back to home".
- Each case-study header has a row with Company, My contribution and Timeline (or Status), and a short highlight beside the intro on some pages.

## The building on the home page
- It is a short looping video: `video/building.mp4` (about 1.3 MB, no sound). It plays once and rests on its last frame. `images/building-poster.webp` is the still frame shown before it loads and for people who prefer reduced motion.
- The video stays paused for visitors with "reduce motion" turned on.
- The six door links are the `.door` elements in `index.html`, placed with percentages of the video frame. If you replace the video, keep the same framing or move the percentages.

## Personal projects
- Babeleo links to https://babeleo.vercel.app. Ace links to its ElevenLabs agent. AI for Seniors links to the course playlist on YouTube. There are no "Live" labels.
- Ace uses two test-conversation screenshots. They are labelled as test conversations from the author's own testing.
- AI for Seniors uses the course trailer (`video/ai-for-seniors-trailer.mp4`, 1280 wide, about 3 MB). Captions are in `video/ai-for-seniors-trailer.en.vtt`, timed by ear from the transcript, so check them once against the video. The transcript is also on the page.
- The home page shows a short list that links to `personal.html`.

## Images
- All images are WebP. Tall screenshots are cropped to the part that matters. There is no "View larger" pop-up.
- Your original PNGs are kept outside the site folder, in `portfolio/source-screenshots/`. Re-crop from those when a screenshot changes.
- See `images/README.md` for which image is used where.

## Notes
- Participant evidence, transcripts, protocol excerpts and other research records are not on the site beyond approved copy and the screenshots already published. Add more only once approved.
- The email address is assembled in the browser so it never appears in the page source. The only other contact link is LinkedIn.
- Details that still need approval are deliberately left off the site.

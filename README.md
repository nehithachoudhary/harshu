# Happy Birthday, Harshu — Memory Book Edition

A locally runnable birthday scrapbook website using the Midnight Rose palette (plum, burgundy, dusty rose and rose-gold).

## Run in VS Code
1. Extract this ZIP.
2. Open the `harshu-birthday-website` folder in VS Code.
3. Open `index.html` with the Live Server extension.
4. No npm install or build step is required.

## Included
- Midnight Rose visual theme with sparkles and subtle motion.
- Intro portrait from the earlier supplied photograph.
- Heart-shaped photo mosaic made from the photographs supplied in this conversation.
- Memory-book gallery containing all 16 newly supplied images as full, unaltered image files.
- Click any heart tile or album page to open the photograph in a larger viewer.
- Our Timeline section with editable chapter captions.
- Secret Letters cards with opening message modals.
- Floating photo decorations.
- Existing birthday letter, reasons carousel, friends' voice-note section and friends' letters.
- Responsive layout for desktop and mobile.

## Photos
Your supplied photographs are organized into solo, duo and timeline folders. Solo photographs are used across the personal sections and heart mosaic; duo photographs are reserved for the Memories gallery and interactive Memory Book.

The intro portrait remains `assets/photos/solo/`.

## Personalise the content
- Edit the timeline chapter headings and descriptions in `index.html`.
- Edit the secret-letter text in the `data-secret` and `data-message` attributes in `index.html`.
- Edit friends, audio file paths and letter text in the `friends` array in `script.js`.
- Put each friend's MP3 in `assets/voice-notes/` and update the matching path.

## Note
The birthday letter and timeline contain editable sample wording. Replace it with your own memories and dates if you want those details to be specific. The project is a local recreation, not the original website source.


## Latest visual refinements
- Rebuilt the heart collage as a symmetrical 15-column by 13-row silhouette with tightly aligned square photo tiles.
- Added two low-opacity, softly faded photographs behind the circular intro portrait.
- Increased the floating Polaroid decorations to 12 and added scroll-aware parallax drift plus gentle bobbing.
- Kept the timeline and existing Midnight Rose theme.


## Heart mosaic adjustment
The heart symbol now uses exactly 27 photo tiles in a compact 7-column by 6-row heart silhouette. The 16 original photos are reused to fill the 27 positions; the heart is not made from dozens of tiny repeated tiles.

The heart collage has been shortened vertically: it now uses 28 photo tiles across 5 rows, with a shorter pointed bottom and a wider overall silhouette.


## Heart tile correction
The heart is now a 7-column by 6-row complete heart with 27 square photo tiles. Every tile uses a 1:1 square crop, and the final bottom point is one centered square tile.


## Separate interactive Our Memory Book
- The heart mosaic now has its own section titled "My Heart Holds These Memories".
- A separate "Our Memory Book" section has a decorative closed front cover.
- Click the cover to open the album.
- Use Next / Previous or click the page images to flip through the 16 supplied photographs.
- The page-turn animation uses a 3D flip effect; arrow keys also navigate, and Escape closes the book.
- All captions are editable in the `captions` array in `script.js`.


## Magazine-style page turning update
- Removed the Previous and Next buttons from the open photo album.
- Click anywhere on the right-hand page to flip forward.
- Click anywhere on the left-hand page to flip backward.
- Added a slower thin-sheet 3D turn with front/back paper faces, edge shading, and a moving curl highlight.
- Keyboard arrow keys remain available; Escape closes the album.


## Memory book layout refinement
- Reworked the open spread with a fixed, centered photo frame so portrait and landscape images fit without stretching or cropping.
- Rebuilt the turning sheet as a spine-anchored 3D page with front and reverse faces, page-edge shading and a longer, softer curl-like shadow.
- The right page flips forward; the left page flips backward. No navigation buttons are used.
- The rest of the site and supplied photo assets remain unchanged.


## Realistic memory-book engine
The old hand-written CSS page-turn animation has been replaced with StPageFlip (page-flip 2.0.7), a dedicated soft-page flipbook engine. The first and last pages are hard covers; the 16 supplied photographs are individual soft pages. The engine supports page-corner drag/click interaction, realistic page shadows, touch interaction and portrait mode. The library is loaded from jsDelivr, so an internet connection is required when the website runs. Start the site with VS Code Live Server for the best experience.


## Birthday-world visual refresh (16 November 2026)
- Restored the missing **Memories We Cherish** section as a 16-photo Polaroid gallery with hover-revealed captions and click-to-view lightbox.
- Added a soft, blurred, low-opacity full-page photograph behind the Midnight Rose background.
- Added floating hearts, roses, sparkles, teddy bears, envelopes and other cute icons; their drift responds to page scrolling.
- Added light emoji garlands between sections and gentle scroll-reveal animations.
- Replaced the original plain letter panel with an animated envelope, scratch-to-reveal card, folded note and unfolding letter. The five letter pages and their navigation are retained.
- Replaced the default pointer with a small heart-shaped cursor.
- Existing heart mosaic, memory book, timeline, secret letters, voice notes and friend letters are retained.
- The full-page background uses a supplied solo photograph.


## Floating decoration refinement
- Reduced the floating decorations from 38 to 14, with smaller icons and slower upward travel.
- Moved the emoji layer behind the website content so the decorations float through the dark background and empty spaces, never over the photographs, polaroids or cards.
- Darkened the blurred background photograph using lower image opacity, reduced brightness and a stronger deep-plum overlay.


## Personal photos and letters
- `assets/photos/solo/`: solo photographs used across the hero, heart mosaic, timeline accents and floating photo cards.
- `assets/photos/duo/`: duo photographs used only in Memories We Cherish and the interactive Memory Book.
- `assets/photos/timeline/`: the two supplied timeline chapter photographs.
- `personal-content.js`: exact wording from the supplied main birthday letter and four secret letters.
- Voice Notes and Friends Letters are intentionally left as separate coming-soon areas until their recordings and letters are provided.

## Friends' letters and voice notes
The supplied friend content is included in `assets/friends/` and loaded from `friends-content.js`.
- Four letters appear in **Letters from Friends**. Select a friend's card to read the full letter.
- Twelve voice notes appear in **Voice Notes**, with playback controls and the supplied profile photos.
- The supplied `hero pic.jpg` replaces the home-page hero portrait.
All original website sections and the background music are retained.

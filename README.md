# First Take

A two-page website that helps student and beginner musicians find a useful lesson and follow a first-session plan. Built with HTML, CSS, and plain JavaScript; no framework, database, or build step.

For a ready-to-practise script and simple professor questions with answers, read [Final-Website-Guide.txt](presentation/Final-Website-Guide.txt).

## Open it

Open `index.html` in your browser, then use **Your session** to open the checklist. Keep `index.html`, `session.html`, `styles.css`, and `script.js` together.

The local pages work without internet; external lessons need internet access. Progress is stored in this browser only. Saving on local file URLs varies by browser, so test refresh saving in the browser you will present with. For more consistent local storage, serve this folder using `python3 -m http.server 8000` and open `http://localhost:8000`.

## What changed after the feedback

- Clearer audience: student and beginner musicians; returning users for progress restoration.
- Six resource cards now link to real lessons and tools, rather than sample advice alone.
- Step 3 gives two concrete starting activities and direct links for learning melodies and beats.
- A dark plum hero, lime accents, large headings, CSS record and resource illustrations, subtle hover effects, mobile layouts, and consistent navigation.
- A progress bar and completion message make checklist progress easier to see.
- The original storage key and checkbox IDs remain, so previous saved ticks can still load.

## Revised user stories

**US.1:** As a student or beginner musician who feels overwhelmed by scattered tutorials, I want to find beginner-friendly guidance for the topic I am practising, so that I can spend less time searching and confidently try one idea.

**Pain point:** Too much advice, with no clear starting point.

**Website response:** Topic filtering, short activities, and direct links to learning resources.

**Acceptance checks:** All topics shows six cards. Getting started and Beats & rhythm each show two; Melodies and Recording each show one. Each visible card offers a relevant learning link. The result count matches the visible cards.

**US.2:** As a returning user who cannot remember where I left off, I want to return to my previous session progress, so that I can continue without repeating completed steps.

**Pain point:** Losing track of completed work after a break.

**Website response:** Saved checklist ticks, automatic restoration, and a visible progress count and bar.

**Acceptance checks:** Tick two steps and refresh: both ticks return and progress shows 2 of 5 when storage is available. Untick a step and refresh: it stays unticked. Complete all five for the completion message. If saved data is invalid or storage is blocked, show a helpful message and allow the checklist to work for the visit.

## Code explained in simple English

| File or function | Exactly what it does |
| --- | --- |
| `index.html` | Holds the welcome section, topic dropdown, six resource cards, and links to external lessons. |
| `session.html` | Holds the five checkboxes, instructions, lesson links, and progress bar. |
| `styles.css` | Sets colours, fonts, spacing, cards, buttons, and layouts. CSS gradients and shapes draw the record, waveform, and six resource illustrations. CSS also supplies hover effects. |
| CSS Grid | Places resource cards and page sections in columns. |
| CSS media queries | Change columns and spacing at 960px and 600px. A reduced-motion query disables hover movement when requested. |
| CSS gradients, border-radius, and box-shadow | Draw the record grooves, circular label, coloured illustrations, and soft shadows. |
| CSS :hover, transform, and transition | Lift cards and buttons slightly and smoothly when hovered. |
| `filterResources()` | Reads the selected topic, shows matching cards, hides others, and updates the result count. |
| `restoreProgress()` | Reads saved checkbox IDs from this browser and ticks the matching steps when the page opens. |
| `updateProgress()` | Collects checked IDs, updates the count and progress bar, and chooses an encouragement message. Returns the IDs for saving. |
| `saveProgress()` | Calls `updateProgress()`, converts the completed IDs to text, and saves them in browser storage. |

### Small pieces of JavaScript you can explain

| Code | Simple meaning |
| --- | --- |
| `querySelector()` / `querySelectorAll()` | Find one element or a group of elements in the HTML. |
| `addEventListener('change', ...)` | Run a function when the user changes a dropdown or checkbox. |
| `forEach()` | Check every card or checkbox one at a time. |
| `dataset.topic` | Read a card's topic from its HTML `data-topic` label. |
| `hidden` | Show or hide an element. |
| `textContent` | Change the text displayed on the page. |
| `localStorage.getItem()` / `setItem()` | Read and save information in the current browser. |
| `JSON.stringify()` / `JSON.parse()` | Convert a list to stored text and convert that text back to a list. |
| `includes()` | Check whether a saved list contains a checkbox's ID. |
| `try...catch` | Handle unreadable saved data or unavailable storage with a helpful message. |
| `if (topicFilter)` / `if (checklist)` | Run only the code needed for the page that is open. |
| `defer` in HTML | Wait for the HTML to be read before running the script. |

There are four named functions to understand. The small unnamed functions inside `forEach()` simply describe what to do for each item.

## A short explanation to say aloud

“First Take helps student and beginner musicians who do not know where to start. I responded to the feedback by making the user stories focus on uncertainty and losing your place. The website provides topic-based resources, real learning links, and practical help beside the melody-or-beat step. HTML holds the content, CSS controls the design, and JavaScript filters the resources and saves checklist progress. Browser storage restores the ticks when a user returns.”

Use this as a guide and describe your own contribution accurately.

## A quick presentation demo

1. Open Home & resources and explain the audience and purpose.
2. Choose Melodies: show the single matching card, then restore All topics.
3. Open Your session. Point out the two learning links beside step 3.
4. Tick two steps: explain the count and progress bar. Refresh to show restoration.
5. Complete all five for the finishing message. Untick boxes to clear progress.

The website guides music-making; it does not record or upload audio. Audio must be saved in the user's music app. No accounts or cross-device syncing are included. Clearing browser data can remove saved ticks.

## Resource references

- [Ableton: music-making basics](https://learningmusic.ableton.com/)
- [Ableton: beat and tempo](https://learningmusic.ableton.com/make-beats/beat-and-tempo.html)
- [Ableton: make beats](https://learningmusic.ableton.com/make-beats/make-beats.html)
- [Ableton: make melodies](https://learningmusic.ableton.com/make-melodies/make-melodies.html)
- [Chrome Music Lab: Song Maker](https://musiclab.chromeexperiments.com/Song-Maker/) — its compatibility message recommends Chrome.
- [Audacity: recording your voice with a microphone](https://support.audacityteam.org/basics/recording-your-voice-and-microphone)

Resource pages were checked during this update. External links use a new tab so the checklist stays open. Links include the provider's name in the surrounding content.

## Verification and presentation files

JavaScript syntax, HTML structure/local targets, and simulated filtering, storage restoration, progress updates, and storage failures were checked during development. Browser rendering and actual browser storage still need checking in your presentation browser. Also check the layout on a phone-sized window, keyboard navigation, and 200% zoom. These are review steps, not claims of a full accessibility audit.

Existing PowerPoint, PDF, images, and video in `presentation/` describe an earlier version and have been preserved. The text speaker notes have updated user stories, but the slide files have not been regenerated. Use this README as the guide to the final website and update any older slide wording before presenting.

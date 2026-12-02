---
name: hook-options-board
description: Build a one-page board that shows a client 3 or 4 options for one small piece of a video ad (the opening hook text, a product name reveal, an end card, a caption style), each as a row of real frames at the real voice-over word timings, with one line on why it fits and a stated pick. Use for "give me hook options", "show 3 ways to do the name reveal", "end card options", "caption style options for the client".
---

# Hook options board

One page, one decision. The client opens it, looks at 3 or 4 rows of frames, and replies "Option B". That is the whole job of the board.

It is for the small, repeated pieces of a short-form video ad where taste decides and a written description fails: the text treatment on the first 3 to 5 seconds, the moment the product name appears, the last 3 seconds, the caption look used across the ad. People cannot judge "a red ribbon banner unrolls with the words on it" from a sentence. They can judge it from five frames.

## When to use

- A clip is shot or a voice-over is recorded, and you need the client to choose a look before the editor builds it.
- The client has rejected a hook, reveal or end card and you need fresh directions.
- You have a style already approved on one ad and need matching options for the next product.

Do not use it before there is footage or a timed voice-over. Options drawn on made-up timings fall apart when the real audio arrives. For whole-ad planning use the ad-storyboard-page skill; for the concept and script use creative-concept-brief.

## Inputs you need

1. The clip (or the stretch of it the piece covers), at its delivery size, usually 1080x1920.
2. The exact spoken line for that stretch, as recorded, plus word-level timestamps (Whisper or any transcriber that gives word times).
3. What is already approved: earlier hooks, name reveals, caption styles, colours, fonts, logo files. The new options must sit next to them.
4. The product's own visual elements: the print, the pattern, the pack, the label colours. These are where the options come from.
5. Any hard rules from the client: "logo and URL only on the end card", "keep the question mark", "no script font", "no dark boxes".

## Method

### 1. Get word timings and fix the beats

Transcribe the line with word timestamps and check them by ear against the waveform. Then group the words into beats: each beat is one phrase that gets its own frame on the board.

```bash
node scripts/word_beats.mjs examples/words.json --beats "Meet the|Forest|Friends|blanket"
```

It prints each beat with its start and end time and the list of word times, ready to paste into the board.

Why: options built on guessed timing get approved and then do not fit the audio. Words appearing on screen ahead of or behind the voice look broken. Locking timings first also gives every option the same beats, so the client compares looks, not pacing.

Rules for beats:
- One beat per spoken phrase, 3 to 5 beats for a 3 to 5 second piece.
- Text appears on the frame where its word is spoken, never earlier.
- The last state holds at least 0.8 s (a name, a URL) so it can be read. End cards hold the logo and URL at least 1.4 s of a 3 s card.
- Keep the script's punctuation on screen. If the line is a question, the question mark stays.

### 2. Pull the elements from the product and the clip

List the visual parts you are allowed to use, in this order of preference:

1. Elements cut out of the client's own clip or product (a moon from a blanket print, an animal from a pattern, a charm sewn on a pocket). Remove the background and keep them as found.
2. Objects from the product's world that a viewer recognises at once (a woven care label, a gift tag on twine, a storybook bookmark, fairy lights).
3. Generic motion pieces (sparkles, snow, a light sweep), only as support.

Put the cut-out elements on the board in their own strip with a caption naming each one.

Why: options made from the product's own art look like the brand. Drawn or AI-made stand-ins look like a template and the client spots them. Stating "every element is cut from your clip" heads off the question.

### 3. Write 3 or 4 options, each a different idea

Each option must differ in its core idea, not only in colour. Good sets mix:
- the safe one, closest to what was approved before ("same build-up system as the hook you approved");
- the product-led one, where the product's own feature does the reveal (the reversible blanket flips, the bottle label travels with the hand);
- the most readable one (text on a solid tag or card);
- the most playful or most premium one.

For each option give:
- a short plain name ("Hanging gift tag", "Moon rise", "Counting unicorns");
- one paragraph: what happens and why it fits this product or this line;
- 4 or 5 frames, one per beat, each with a timecode and the spoken words, and one sentence on what is on screen at that moment.

Do not reuse a device from an earlier ad of the same brand unless the client asked for continuity. Say so in the intro, naming the devices you left out ("None reuses the photo-strip or scoreboard from the last ad.").

### 4. Render real frames

Build each frame on the actual clip frame at that timecode, at full size, then scale down for the board. Use the real fonts and colours. Check each full-size frame for:
- the text inside the platform safe zone (as a rough guide, keep clear of the top 14% and the bottom 20%, and of the right-side buttons; on Reels the caption and buttons can cover more of the bottom, so check against the platform's current safe-zone overlay);
- the face, the product and any hands left clear;
- text readable at phone size against the actual background (add a soft glow or a solid tag if not, never a heavy dark box unless the brand uses one).

Why: a mock drawn on a grey rectangle hides the real problem, which is usually text fighting the footage behind it.

### 5. Add the shared notes and your pick

Under the options, a strip of short boxes:
- **Word timing**: the word list with times, so the editor builds from the same numbers.
- **Text**: fonts, colours, what is fixed (logo unchanged, URL in caps).
- **Link to the rest of the ad**: which option carries on into the next piece (the string of lights in the hook comes back in the name reveal).
- **My pick**: one option and one reason, plus a second choice for a different goal ("Option C is the most readable. Option B ties best to the name reveal.").

Always make a pick. A board with no recommendation sends the decision back to you a day later.

### 6. Check and send

- Every frame has a timecode and the words spoken at that time.
- Spoken words on the board match the recording word for word.
- No option breaks a client rule from the inputs.
- Run your plain-language check on the page text (see the plain-english-copy-gate skill).
- Look at every frame at full size before sending.

## Page layout

See `templates/options-board.html`. Structure:

1. Kicker line: brand, ad name, piece, length, "original VO".
2. Title saying what the page shows: "Name reveal: three options".
3. Lead paragraph: the shared rules all options follow, and what was avoided.
4. Optional strip of cut-out elements with names.
5. One section per option: tag ("Option A"), name, why paragraph, a grid of frames with timecode, words and a one-line caption.
6. A row of note boxes: word timing, text rules, link to the rest of the ad, my pick.

Frames go in a 4 or 5 column grid on desktop and 2 or 3 on a phone. The page needs no script and no external font.

## Common traps

- **Too many options.** Five or more makes the client ask for a call. Three or four.
- **Options that differ only in colour.** That is one option with a colour switch. Put colour choices inside the picked option later.
- **Text shown before it is spoken.** Fix timing from the word list.
- **Covering the product at the reveal.** The reveal option that hides the bottom third of the frame must say so ("covers the bottom third").
- **A pick with no reason.** The reason is what makes the client trust the pick.
- **Rebuilding a style the client already approved.** Reuse the approved type system and say you did.

## Worked example (made-up brand)

Example brand: Fernwood Kids, a reversible cotton blanket printed with foxes, pine trees and a crescent moon. Line: "Meet the Forest Friends blanket" (1.8 s spoken, plus a 0.8 s hold, so 2.6 s in all).

Word timing (example): Meet 0.00 · the 0.18 · Forest 0.32 · Friends 0.78 · blanket 1.30 · end 1.80.

| Option | Idea | Beat 1 (0.00) | Beat 2 (0.32) | Beat 3 (0.78) | Beat 4 (1.30-2.6) |
|---|---|---|---|---|---|
| A. Moon rise | Moon cut from the print rises and the name settles under it | Clip dims to dusk, moon rises from the bed | "Forest" fades up in white serif | "Friends" lands in gold | White "REVERSIBLE BLANKET" pill flips open, logo fades in |
| B. Fox delivers it | The fox from the print walks in carrying a ribbon with the name | Fox enters left | Ribbon unrolls behind it | Name sits on the ribbon | Fox exits, pill flips open |
| C. Flip reveal | Real hands flip the blanket and the name is on the other side | Print side, "Meet the" | Hands flip | Plain side, "Forest Friends" | Pill and logo |

My pick: A. The moon is the main motif in the print and the cleanest to read. B is the warmest if the client wants a story.

## What good output looks like

- One page, 3 or 4 options, each a different idea built from the product's own elements.
- Every frame is a real render at the real word time, with the words shown.
- Shared notes give the editor the exact word times and text rules.
- A stated pick with a reason, and a second choice for a different goal.
- The client can answer with one letter.

## Scripts

- `scripts/word_beats.mjs`: groups word timestamps (Whisper JSON, or a simple list) into beats you name, and prints start and end times. Run with `--help`. Node 18+, no dependencies.

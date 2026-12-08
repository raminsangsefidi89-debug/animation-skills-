# Subtitle design skill

## Goal

Create subtitles and captions that preserve meaning, stay synchronized, remain readable on their target screen, and can be edited or rendered reliably. A decorative style is secondary to accurate words, timing, and comprehension.

## Choose the subtitle job first

Distinguish the deliverable before choosing a format or animation:

- **Captions for accessibility:** include meaningful non-speech audio and speaker changes when needed; do not rely on color alone to identify a speaker.
- **Translated subtitles:** preserve meaning and speaker intent; do not silently rewrite or summarize.
- **Social/video overlay captions:** keep the transcript faithful, place it in the platform's safe area, and use motion sparingly.
- **Lyrics or karaoke:** word-level timing and emphasis may be central; provide a readable non-animated state too.
- **Subtitle editing/redesign:** preserve the original text and timings unless the user requests a correction or re-timing.

## Inspect before authoring

1. Inspect the source video/audio, subtitle file, frame size, platform, language(s), script direction, and requested export format.
2. Reuse the project's existing renderer, typography, and timing model if one exists.
3. Identify whether timestamps are cue-level, phrase-level, or word-level. Do not invent precise word timing from a rough sentence transcript.
4. Separate transcript content, timing, speaker metadata, style, and render output so each can be revised independently.
5. If speech recognition or translation is AI-generated, label it as a draft and leave a clear route for human correction.

## Content, timing, and layout

- Keep each cue focused on a natural phrase; break lines at syntactic or spoken pauses, not at arbitrary character counts.
- Use one or two lines as a practical starting point for ordinary captions; adapt to the language, frame, platform, and editorial standard.
- Keep captions on screen long enough to read without lingering after the relevant speech or sound.
- Reading speed is an editorial check, not a universal constant. Any characters-per-second warning must be configurable and reviewed for the language and script; code-point counts are only an approximation for many writing systems.
- Avoid unintended gaps, overlaps, reversed timestamps, and cues outside the media duration. Intentional overlaps (for example, separate speaker tracks) need an explicit model.
- Keep text inside safe areas and away from faces, hands, important action, charts, and platform UI. Check both landscape and vertical crops when relevant.
- Use stable placement and sufficient contrast. A restrained background plate is often more robust than a stack of outline, glow, shadow, and bounce effects.
- Do not encode speaker identity only with color. Include labels or other cues where the context requires them.

## Typography, language, and direction

- Use a font with full glyph coverage for every target language; test punctuation, diacritics, emoji policy, and fallback behavior.
- Preserve Unicode text and original punctuation. Do not split a grapheme or a word just to fit a visual line.
- For right-to-left and mixed-direction text, set direction explicitly when known and use bidi-aware rendering. Test Persian/Arabic text that contains Latin names, numbers, and punctuation.
- Avoid all-caps styling where it harms reading, especially for long captions or scripts where casing does not apply.
- Check text at the actual export dimensions and on a small-screen preview, not only in a large desktop editor.

## Motion and active-word emphasis

- Start with static, readable captions; add motion only when it helps timing, emphasis, or the requested style.
- Prefer a subtle active-word color or weight change over continuous bouncing, flashing, or large positional jumps.
- Keep a reduced-motion path. Do not make the caption disappear, move off-screen, or depend on animation to communicate a word.
- Synchronize word highlighting to a reliable word-alignment track. When confidence is uncertain, highlight a phrase or line instead of pretending to have exact timing.
- Avoid rapid flashing and effects that reduce contrast. Keep the full caption readable while the active token changes.

## Format selection

| Format/output | Appropriate use | Notes |
| --- | --- | --- |
| SRT | Interchange and simple editing | Broad support; limited styling. Keep timing and text clean. |
| WebVTT | Web video tracks | Supports cue metadata and browser caption tracks; rendering and styling support varies by player. |
| ASS/SSA | Rich typesetting and karaoke effects | More styling control but more renderer-specific behavior. Validate with the target renderer and preserve its license when using a renderer library. |
| Burned-in video | Social clips or fixed visual output | Test resolution, safe area, contrast, language shaping, and legibility on target devices. |
| Timed UI component | Interactive player/editor | Keep transcript data separate from visual style and support user controls. |

## Validation and examples

Run structural checks for cue order, start/end validity, duration bounds, blank text, line count, and suspicious reading speed. Treat layout and reading-speed results as warnings where standards vary. Review the rendered result over the actual video, including transitions, speaker changes, and the last frame.

- [`examples/webvtt/basic.vtt`](examples/webvtt/basic.vtt) is an original, bilingual timing example.
- [`examples/css/caption-card.css`](examples/css/caption-card.css) demonstrates a restrained, safe-area-aware overlay.
- [`examples/typescript/validate-cues.ts`](examples/typescript/validate-cues.ts) provides dependency-free structural checks and configurable advisory warnings.
- [`examples/ass/karaoke.ass`](examples/ass/karaoke.ass) is a minimal ASS karaoke-style sample for a compatible renderer.

## Review checklist

- Are the words faithful, correctly attributed, and reviewed if produced by ASR/translation?
- Are timings monotonic, within media bounds, and aligned to speech or sound?
- Are line breaks natural and reading speed appropriate for the language and audience?
- Is the caption legible at export size, in safe areas, and over light and dark footage?
- Are RTL text, mixed-direction text, punctuation, and font coverage tested?
- Does word highlighting use reliable timing, remain understandable without motion, and respect reduced motion?
- Does the chosen subtitle format render correctly in the intended player or export pipeline?

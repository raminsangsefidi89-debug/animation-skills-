# AI illustration and visual storytelling skill

## Goal

Turn a visual brief into an original, readable, reviewable illustration, banner, video frame, storyboard, or animatic plan. Use generative AI as one tool in a human-led design process—not as a substitute for story, visual decisions, rights checks, or critique.

This module extends the repository’s animation guidance. For motion timing, transitions, or frame-based animation, also read [`skills/animation-motions/SKILL.md`](../animation-motions/SKILL.md). For a user-supplied image or file, read [`skills/file-redesign/SKILL.md`](../file-redesign/SKILL.md) and preserve the source unless asked otherwise.

## Read before creating or editing

1. Read the root [`AGENTS.md`](../../AGENTS.md), this guide, and the closest example.
2. Inspect the target format, aspect ratio, platform, intended audience, and any existing project style tokens.
3. Read the [image-rights and privacy guide](../../docs/legal/image-rights-and-privacy.md) before using real photographs, identifiable people, brand assets, third-party artwork, or an external image-generation service.
4. Inspect the reference-folder notes before adding assets: [`references/`](../../references/README.md).
5. Do not upload, publish, or reuse a user’s image, video, voice, or private information outside the requested workspace. Ask before sending a user-provided reference to a third-party model or service.

## The learning and production path

Start with the audience and story; write the prompt only after the visual decisions are clear.

| Stage | Produce | Design questions |
| --- | --- | --- |
| 1. Story and emotional intent | One-sentence premise, audience, desired feeling, and change | What should the viewer understand or feel first, and what changes by the end? |
| 2. Shot list | A short sequence of beats with shot size, viewpoint, subject/action, and continuity notes | Which moment is the clearest image of each beat? What can be left out? |
| 3. Camera, composition, and light | Frame ratio, horizon, leading lines, foreground/midground/background, light source, contrast, and color hierarchy | Where should the eye enter, pause, and leave? Does the image still read as a thumbnail? |
| 4. Attention and critique | A human-readable focal hierarchy plus a review plan | Does contrast serve the story? Are saliency predictions only being used as one diagnostic rather than as ground truth? |
| 5. Storyboard or animatic plan | Ordered key frames, transitions, approximate durations, and optional sound/dialogue notes | Is the action understandable without a polished render? Does screen direction and eyeline match across cuts? |
| 6. Style direction | Observable visual attributes, not an unlicensed artist-name shortcut | Which palette, edge quality, texture, shape language, material, and detail level support the intended mood? |
| 7. AI-assisted rendering | Prompt, generated candidates, selected version, and human edits | Which one variable should change in the next iteration? What must remain invariant? |
| 8. Delivery and provenance | Final file, brief, relevant prompt/model/terms notes, and rights/AI disclosure decision | Can another person verify the source, intended use, and remaining limitations? |

The examples in [`examples/story-to-prompt.md`](examples/story-to-prompt.md) and the original visual studies in [`references/`](../../references/README.md) demonstrate this workflow.

## Write a visual brief

Use [`templates/visual-brief.md`](templates/visual-brief.md) before prompting. At minimum, record:

- **Purpose and story:** audience, key message, emotional shift, subject, action, and setting.
- **Output:** still/video/storyboard/banner, aspect ratio, pixel dimensions, delivery format, safe area, and platform crop variants.
- **Composition:** shot size, viewpoint, lens perspective if relevant, focal point, negative space, horizon, depth layers, and screen direction.
- **Light and color:** source, direction, softness, contrast, time/weather, palette, and which color carries emphasis.
- **Style:** broad visual properties (for example, flat cut-paper shapes, soft graphite edges, restrained grain), not a request to copy a particular creator’s distinctive work.
- **Constraints:** what must appear, what must not change, text/logo treatment, accessibility, cultural context, and technical limits.
- **References and rights:** asset IDs, exact source and license, permitted uses, identifiable people, relevant releases/permissions, and whether a service will receive the file.

For a banner, check the widest and narrowest crop and reserve an explicit text-safe area. For an individual video frame, check the shot against adjacent frames. For a storyboard, make action and staging legible in rough thumbnails before polishing line or color. Do not rely on generated lettering for essential copy: add and proofread real text in the layout tool.

## Use attention and aesthetic tools carefully

- Begin with a human-defined focal hierarchy: primary action, supporting context, and quiet areas. Test the image at its actual display size, in grayscale, and with expected crops.
- A saliency map is a model’s prediction of likely visual prominence—not a measurement of what every viewer notices, understands, or values. It can miss narrative meaning, cultural context, accessibility needs, and differences between viewers.
- Use saliency or aesthetic-scoring tools only when they answer a specific review question. Record the model/version and limitations; never treat a score as an objective quality verdict or as proof of user attention.
- Ask people to describe the focal point and story without explanation. If their answers conflict with the brief, revise the image rather than adding more effects.
- If using eye tracking or other participant data, obtain appropriate informed consent, minimise collection, protect the data, and follow the applicable ethics and privacy requirements.

Optional research tools include [DeepGaze](https://github.com/matthias-k/DeepGaze), [pysaliency](https://github.com/matthias-k/pysaliency), [PsychoPy](https://github.com/psychopy/psychopy), [PsychoJS](https://github.com/psychopy/psychojs), and [NIMA](https://github.com/titu1994/neural-image-assessment). These are study references, not required dependencies or endorsements. Verify the current code, model-weight, dataset, image, and participant-data terms separately; a code license does not automatically license weights or training datasets.

## Prompting and iteration

Use a compact prompt with explicit design decisions, then change one major variable at a time. A useful order is:

1. output and format;
2. subject and action;
3. setting and story beat;
4. shot size, viewpoint, and composition;
5. light, palette, and atmosphere;
6. broad style attributes and material cues;
7. constraints and exclusions;
8. final text-handling instruction (usually “leave clear space for copy; do not render lettering”).

Keep the story, subject identity, and framing stable while testing one change such as light direction or palette. Save the prompt and model/version with the selected output where the tool permits. Avoid repeatedly adding adjectives without diagnosing what failed.

## References, privacy, and responsible use

- Only use references supplied by the user within the requested scope or assets whose exact licence and intended use have been checked. Publicly viewable does not mean public domain, reusable, or permitted for AI input/training.
- Record the photographer/creator, source URL, exact licence/version, attribution text, date checked, allowed commercial/derivative uses, and any restrictions using [`templates/reference-record.md`](templates/reference-record.md). Keep a separate record for a person’s release or privacy/legal basis; a copyright licence does not provide it.
- Check the AI service’s current terms for input rights, retention, model-training use, output rights, commercial use, and removal. Terms for a model or platform do not grant rights in someone else’s photograph, character, logo, or likeness.
- Do not create or request sexualised images of minors or non-consensual intimate depictions of an identifiable person. Do not imitate a real person’s face/voice or imply their endorsement without clear authority and a lawful purpose. When intent, consent, age, or release scope is unclear, stop and ask rather than uploading or generating.
- Describe style through general, observable attributes—palette, geometry, texture, line, medium, light, and era—rather than naming a living artist or asking for an exact replica of a contemporary artist’s work. This is a risk-reduction practice, not a guarantee about what is or is not lawful in every jurisdiction.
- Preserve original user-provided files. Keep generated candidates and human-edited deliverables distinct, and do not claim a tool’s terms guarantee copyright ownership.

## Human review checklist

- Does the image communicate the story and intended emotional change at the target size?
- Is the focal point clear without relying on generated text, motion, or color alone?
- Are composition, crop, lighting, silhouette, screen direction, and continuity intentional?
- Are people, cultures, locations, brands, and background artwork represented accurately and respectfully?
- Are there unintended artifacts, extra objects, malformed hands/faces, or misleading details?
- Are contrast, legibility, safe areas, and alternative text/captions appropriate for the target?
- Are reference rights, privacy, service terms, and any disclosure requirements checked for the actual use and jurisdiction?
- Is the source image preserved, and is there enough provenance to review or revise the work later?

## Related references and templates

- [Visual brief template](templates/visual-brief.md)
- [Reference record template](templates/reference-record.md)
- [Story-to-prompt example](examples/story-to-prompt.md)
- [Reference library index](../../references/README.md)
- [Image rights and privacy guide](../../docs/legal/image-rights-and-privacy.md)
- [ACMI storyboards](https://www.acmi.net.au/education/school-program-and-resources/film-it-storyboards/), [Pixar in a Box: Storytelling](https://www.khanacademy.org/computing/pixar/storytelling), and [Toon Boom Storyboard Foundation](https://learn.toonboom.com/courses/storyboard-foundation) are optional learning resources. Their lesson material or downloadable assets are not reproduced here; check their terms before reuse.

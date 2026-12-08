# Animation motions skill

## Goal

Turn an animation request into an intentional, accessible, maintainable implementation. This is the first learning module in the repository and is the default starting point for motion tasks.

## Read and inspect first

- Read the root `AGENTS.md` and this guide.
- Inspect the user's files, existing UI, framework, animation dependencies, and target runtime.
- Read [`reanimation-reference.md`](reanimation-reference.md) for cel/sprite animation, branching transitions, animation overrides, or percentage-driven behavior.
- Reuse the closest example rather than starting from a generic preset library. Do not assume that a browser example fits Unity, a mobile app, a video renderer, or another runtime.

## Classify the motion

Choose the smallest useful category, then define its intent:

| Category | Common examples | Questions to answer |
| --- | --- | --- |
| State transition | open/closed panel, selected tab, route change | What state changed, and how does motion make it clear? |
| Feedback | loading, success, error, progress | What event starts/stops it? Does it loop? |
| Entrance/exit | reveal, dismiss, scene transition | What should enter/leave, and what happens to focus and layout? |
| Gesture/interaction | drag, swipe, hover, press | What are the bounds, cancellation, and reduced-motion behaviors? |
| Scroll/time-linked | parallax, scrubbed timeline, scroll reveal | Is the motion tied to scroll position or merely triggered by it? |
| Character/sprite/cel | idle, walk, jump, hit, turn | What are the poses, timing, direction, transition, and interruption rules? |
| Kinetic typography/captions | word highlight, line reveal, title | Is text still readable at the intended size, speed, language, and safe area? |
| 2D/3D or data motion | diagram, chart, camera, particle | What needs to remain stable and legible while the view changes? |

Write a short motion brief before implementation:

```text
Purpose: the information or feeling the motion communicates
Target: element, character, scene, or data
Trigger: state change, event, gesture, time, or scroll position
From → to: visible properties or poses
Timing: duration, delay, overlap, and repetition
Easing: why the chosen curve fits the motion
Interruptions: how a second input or state change is handled
Constraints: platform, reduced motion, accessibility, and performance
```

Do not invent a duration when the source project already defines motion tokens. Otherwise choose a restrained duration and test it in context. As a starting point—not a rule—micro-feedback is often around 100–200 ms, ordinary UI transitions around 180–350 ms, and larger scene changes may need longer. Use linear motion for continuous or progress-linked movement; use ease-out for arrivals, ease-in for departures, and spring behavior only when its overshoot/settling serves the intent.

## Implementation principles

1. **Communicate state, not noise.** Every movement should clarify a cause, hierarchy, relationship, or result.
2. **Make the sequence readable.** Separate primary and secondary actions; use stagger only when it improves grouping or narrative.
3. **Use the right driver.** Distinguish a time-based animation from a state transition, gesture, scroll-linked animation, and frame-based render.
4. **Model interruptions.** Rapid toggles, route changes, input cancellation, and animation completion must leave the UI in a valid state.
5. **Keep rendering efficient.** Prefer compositor-friendly properties where appropriate; do not animate layout-heavy properties or apply `will-change` globally without measurement.
6. **Respect reduced motion.** Detect the platform preference and replace travel, parallax, zoom, or looping effects with a restrained state change or immediate result. Do not remove essential information.
7. **Preserve access.** Keep focus order, accessible state, keyboard interaction, captions, and screen-reader announcements correct during entry and exit.
8. **Design for failure.** Provide a useful non-animated final state if an animation API is unavailable or cancelled.
9. **Keep source editable.** Use named states/tokens and explain timing; avoid opaque one-off values when a project-level token already exists.

## Choosing a state model

- Use a small enum/state machine when the set of states and transitions is simple and explicit.
- Use a hierarchical or graph-like model when a character or UI has shared transitions, one-off actions, progress-driven branches, or overrides that would make a flat state machine hard to read.
- Keep animation selection separate from input interpretation where practical. Document priorities for interruption and which events signal completion.
- Avoid recreating a specific library's API unless the project actually depends on it.

## Examples

- [`examples/css/enter-exit.css`](examples/css/enter-exit.css) shows a small CSS state transition and reduced-motion fallback.
- [`examples/typescript/motion-sequence.ts`](examples/typescript/motion-sequence.ts) shows a Web Animations API alternative with cancellation and reduced-motion handling.

These are alternative implementation styles; do not apply both to the same element unless the project intentionally composes them.

## Review checklist

- Does the result match the user's reference and target platform?
- Can the user understand the starting state, change, and final state without relying on motion alone?
- Are timing, easing, interruption, and repeat behavior intentional?
- Do rapid input, cancellation, resize, and reduced-motion settings leave a valid result?
- Are keyboard focus, accessibility state, text contrast, and caption legibility preserved?
- Is the implementation consistent with the host project's dependencies and patterns?
- Have tests, previews, or a clear manual verification path been provided?

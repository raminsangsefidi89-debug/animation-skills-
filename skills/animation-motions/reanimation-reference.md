# Reanimation reference

## Source

- Project: [aarthificial/reanimation](https://github.com/aarthificial/reanimation)
- Project README: [Reanimator](https://github.com/aarthificial/reanimation#readme)
- License reported by GitHub: MIT. The upstream license file is [`LICENSE.md`](https://github.com/aarthificial/reanimation/blob/master/LICENSE.md).

This is the requested starting reference for animation motions. It is a Unity/C# animator tailored to traditional animation represented by a sequence of cels. Its README describes animation switching, transitional/one-off animations, percentage-driven animations, overrides, and events. It presents a tree-like graph as an alternative to a finite state machine.

## Transferable design ideas

These are architectural lessons to adapt, not a copy of the library's API:

1. **Keep pose data separate from decision logic.** A cel or sprite frame describes what is shown; a controller decides which animation is appropriate.
2. **Represent transitions explicitly.** Give one-off transitions and termination/completion behavior a visible place in the model instead of hiding them in scattered conditionals.
3. **Support more than elapsed time.** Some motions are driven by normalized progress, a gesture, a gameplay parameter, or another event.
4. **Define override and priority rules.** A hit reaction, user action, or accessibility preference may need to supersede a background/idle animation.
5. **Expose meaningful events.** Completion or marker events can coordinate sound, input, effects, or the next animation.
6. **Choose graph depth deliberately.** A tree/graph can avoid an unwieldy flat state machine for branching animation, but it also needs clear priorities and tests. A small state machine remains preferable for a small state set.

## Concept mapping

| Reanimation concept | General-purpose interpretation |
| --- | --- |
| Cel / sprite frame | Pose, frame, image, or renderable visual state |
| Animation node | Reusable animation intent or clip definition |
| Switch / transition node | Rule that chooses the next state or transition |
| One-off / transitional animation | Temporary action that leads back to a stable state or a selected next state |
| Percentage-driven animation | Progress- or gesture-linked motion with normalized input |
| Override | Explicit priority or layered replacement of a lower-priority motion |
| Event / termination | Completion marker used by the surrounding system |

## Use boundaries

- Do not require Unity, copy its architecture into unrelated projects, or treat this reference as the only valid model.
- The code and assets from the upstream project are not vendored in this repository. If a future change copies any upstream code or substantial excerpt, retain the required copyright and MIT license notice and review the exact files first.
- The separate [`reanimation-demo`](https://github.com/aarthificial/reanimation-demo) repository identifies its assets as CC BY 4.0; do not assume demo assets share the code library's license.

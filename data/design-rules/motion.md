# Motion rules

- Micro-interactions 150 to 300ms, panels 300 to 500ms. Ease-out on enter, ease-in on exit. Animate `transform` and `opacity` only.
- One continuous movement per change; motion explains cause and effect, never decorates.
- Every animation needs a `prefers-reduced-motion` path (instant state) and must pause when off-screen (`IntersectionObserver`) and in static renderers.
- No infinite loops that keep running off-screen. Pause marquees on hover and when the tab is hidden.
- Do not animate layout properties (width, height, top, left). Use transform and, when a size change is real, a short height transition on a wrapper.
- Counters and typed text settle on their final value immediately when motion is reduced.

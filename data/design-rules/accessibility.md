# Accessibility rules

- Semantic HTML first. Every control is reachable by keyboard: Enter/Space activate, Esc closes, arrows move within a group.
- Visible `:focus-visible` ring; never remove it. Icon-only buttons get `aria-label`.
- Results and counters announce via `aria-live="polite"`; moving numbers are `aria-hidden` with the final value beside them.
- Touch targets 44x44px minimum. Images have meaningful `alt`; decorative images use `alt=""`.
- Dialogs: `aria-modal`, labelled heading, focus trap, focus returns to the trigger on close.
- Links only `https` / `http` / `mailto` / `tel`; external links get `rel="noopener noreferrer"`.
- Disabled states keep readable contrast and explain why in text or an `aria-describedby` note.

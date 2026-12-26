# Reading Progress Bar

A thin bar that fills as visitors read. Set its colors, direction and smoothing.

- Tier: free
- Category: blog
- Install (Framer Marketplace): https://www.framer.com/marketplace/components/reading-progress-bar/

## When to use

- Long blog posts and guides
- Docs pages with a sticky top bar

## When not to use

- Pages that already show a table of contents and reading time
- Single-screen landing pages

## Install steps

1. Open https://www.framer.com/marketplace/components/reading-progress-bar/ and press Get (it is free).
2. Add the component to your Framer project, then drag it onto the page canvas.
3. Select it and set the options in the right-hand Property panel.
4. Preview and publish.

## Property controls

- Fill (color) default: #7C5CFF
- Track (color) default: rgba(0, 0, 0, 0.08)
- Grow From (enum(left, center, right)) default: left options: left, center, right
- Rounded (boolean) default: True
- Smooth (boolean) default: True

## Tips

- Set the height to 3 to 4px; thicker reads as an ad bar.
- Use "center" Grow From on symmetrical layouts.
- Turn Smooth off if you already run a scroll-driven animation next to it.

## Accessibility and motion

- The component ships with keyboard focus styles and aria labels where they are needed.
- Animations pause off-screen with IntersectionObserver and respect prefers-reduced-motion.
- If you change colors, keep 4.5:1 contrast for body text and 3:1 for UI boundaries.

Source list: https://www.framer.com/marketplace/components/reading-progress-bar/

# Liquid Preloader

A loading screen where a wave rises inside a big counter, then slides away. Follows the real page load and skips returning visitors.

- Tier: free
- Category: loader
- Install (Framer Marketplace): https://www.framer.com/marketplace/components/liquid-preloader/

## When to use

- Portfolio and brand sites where the first screen sets the mood
- A site with a single heavy hero image

## When not to use

- Repeat visits (leave "skip returning visitors" on)
- Checkout, docs or any page whose job is speed

## Install steps

1. Open https://www.framer.com/marketplace/components/liquid-preloader/ and press Get (it is free).
2. Add the component to your Framer project, then drag it onto the page canvas.
3. Select it and set the options in the right-hand Property panel.
4. Preview and publish.

## Property controls

- Style (enum(number, logo, bar)) default: number options: number, logo, bar
- Logo (responsiveimage)
- Logo Size (number) default: 140
- Number Size (number) default: 200
- % Sign (boolean) default: True
- Position (enum(bottomLeft, bottomRight, center)) default: bottomLeft options: bottomLeft, bottomRight, center
- Wave (number) default: 6
- Show (enum(load, session, first)) default: session options: load, session, first
- Min Time (number) default: 1.5
- Exit (enum(slideUp, slideDown, fade, circle)) default: slideUp options: slideUp, slideDown, fade, circle
- Exit Time (number) default: .7
- Status Text (boolean) default: True
- Loading (text) default: Loading
- Almost (text) default: Almost there
- Background (color) default: #FFFFFF
- Fill (color) default: #111111
- Empty (color) default: #E6E6E6
- Status (color) default: #8A8A8A
- Font (font)
- On Canvas (enum(show, hide)) default: show options: show, hide
- Canvas % (number) default: 60

## Tips

- Keep Min Time under 1.2s so the loader never delays a fast page.
- Use a short Status Text instead of a percentage if the site does not measure real progress.
- Test with throttled network; the wave should finish with the page, not before it.

## Accessibility and motion

- The component ships with keyboard focus styles and aria labels where they are needed.
- Animations pause off-screen with IntersectionObserver and respect prefers-reduced-motion.
- If you change colors, keep 4.5:1 contrast for body text and 3:1 for UI boundaries.

Source list: https://www.framer.com/marketplace/components/liquid-preloader/

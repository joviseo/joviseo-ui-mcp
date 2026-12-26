# Living Landscape

An animated desert background drawn live in layers. Dunes move with the mouse, a caravan walks as visitors scroll, and the sky turns from dawn to night.

- Tier: free
- Category: background
- Install (Framer Marketplace): https://www.framer.com/marketplace/components/living-landscape/

## When to use

- A hero background with a desert or travel theme
- Story sections that change with daylight

## When not to use

- Text-dense sections that need a quiet background
- Pages on low-end phones (the canvas is a live drawing)

## Install steps

1. Open https://www.framer.com/marketplace/components/living-landscape/ and press Get (it is free).
2. Add the component to your Framer project, then drag it onto the page canvas.
3. Select it and set the options in the right-hand Property panel.
4. Preview and publish.

## Property controls

- Time (object) default: cycle options: fixed, cycle
- Motion (object) default: 1
- Layers (number) default: 6
- Relief (number) default: 1
- Stars (boolean) default: True
- Clouds (boolean) default: True
- Caravan (boolean) default: True
- Film Grain (number) default: .06

## Tips

- Keep the text block over the sky area where the layers are calmest.
- Turn the Caravan off for a cleaner backdrop behind a headline.
- Set Time to Auto so the sky follows the visitor's local hour, or pin it to Dusk for a fixed brand look.

## Accessibility and motion

- The component ships with keyboard focus styles and aria labels where they are needed.
- Animations pause off-screen with IntersectionObserver and respect prefers-reduced-motion.
- If you change colors, keep 4.5:1 contrast for body text and 3:1 for UI boundaries.

Source list: https://www.framer.com/marketplace/components/living-landscape/

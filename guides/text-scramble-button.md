# Text Scramble Button

The label scrambles into random characters and resolves back, letter by letter, on hover.

- Tier: free
- Category: buttons
- Install (Framer Marketplace): https://www.framer.com/marketplace/components/text-scramble-button/

## When to use

- CTA buttons that should feel playful
- Portfolio contact buttons

## When not to use

- Checkout or payment buttons where the label must stay readable
- Buttons whose label is longer than 24 characters

## Install steps

1. Open https://www.framer.com/marketplace/components/text-scramble-button/ and press Get (it is free).
2. Add the component to your Framer project, then drag it onto the page canvas.
3. Select it and set the options in the right-hand Property panel.
4. Preview and publish.

## Property controls

- Text (text) default: Get Started
- Link (link)
- New Tab (boolean) default: False
- Trigger (enum(hover, appear, both)) default: hover options: hover, appear, both
- Duration (number) default: .6
- Characters (text) default: ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*
- Font (font)
- Text (color) default: #FFFFFF
- Hover Text (color) default: #FFFFFF
- Fill (color) default: #111111
- Hover Fill (color) default: #7C5CFF
- Radius (number) default: 999
- Padding X (number) default: 28
- Padding Y (number) default: 16
- Border (number) default: 0
- Border Color (color) default: #111111

## Tips

- Keep the scrambled run under 500ms; longer feels broken.
- Set the Hover Text to the final label so the button keeps its width.
- Use the Link field so hover-only effects still work on touch (tap opens the link).

## Accessibility and motion

- The component ships with keyboard focus styles and aria labels where they are needed.
- Animations pause off-screen with IntersectionObserver and respect prefers-reduced-motion.
- If you change colors, keep 4.5:1 contrast for body text and 3:1 for UI boundaries.

Source list: https://www.framer.com/marketplace/components/text-scramble-button/

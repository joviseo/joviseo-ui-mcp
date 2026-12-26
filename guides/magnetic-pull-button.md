# Magnetic Pull Button

A button that leans toward the cursor as it gets close, then springs back.

- Tier: free
- Category: buttons
- Install (Framer Marketplace): https://www.framer.com/marketplace/components/magnetic-pull-button/

## When to use

- One primary hero button
- A "Get the pass" or "Book a call" button that should draw the eye

## When not to use

- Forms with several adjacent buttons
- Mobile-only sections (the pull is a pointer effect)

## Install steps

1. Open https://www.framer.com/marketplace/components/magnetic-pull-button/ and press Get (it is free).
2. Add the component to your Framer project, then drag it onto the page canvas.
3. Select it and set the options in the right-hand Property panel.
4. Preview and publish.

## Property controls

- Text (text) default: Hover me
- Link (link)
- New Tab (boolean) default: False
- Strength (number) default: .4
- Label Pull (number) default: .3
- Range (number) default: 60
- Spring (object) default: 150
- Font (font)
- Text (color) default: #FFFFFF
- Hover Text (color) default: #FFFFFF
- Fill (color) default: #111111
- Hover Fill (color) default: #7C5CFF
- Radius (number) default: 999
- Padding X (number) default: 32
- Padding Y (number) default: 18
- Border (number) default: 0
- Border Color (color) default: #111111

## Tips

- Strength around 0.2 to 0.35 feels responsive; higher feels jumpy.
- Keep Range near the button size so it does not react from across the section.
- Use the spring defaults first, then soften the stiffness before raising damping.

## Accessibility and motion

- The component ships with keyboard focus styles and aria labels where they are needed.
- Animations pause off-screen with IntersectionObserver and respect prefers-reduced-motion.
- If you change colors, keep 4.5:1 contrast for body text and 3:1 for UI boundaries.

Source list: https://www.framer.com/marketplace/components/magnetic-pull-button/

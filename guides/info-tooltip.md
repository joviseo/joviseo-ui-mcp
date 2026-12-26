# Info Tooltip

An info icon or an underlined word that shows a short explanation on hover, tap or focus.

- Tier: free
- Category: utility
- Install (Framer Marketplace): https://www.framer.com/marketplace/components/info-tooltip/

## When to use

- Pricing footnotes and plan limits
- Inline explanations of jargon inside a sentence

## When not to use

- Critical legal text that must always be visible
- Touch-only layouts with long tooltip text

## Install steps

1. Open https://www.framer.com/marketplace/components/info-tooltip/ and press Get (it is free).
2. Add the component to your Framer project, then drag it onto the page canvas.
3. Select it and set the options in the right-hand Property panel.
4. Preview and publish.

## Property controls

- Type (enum(icon, text)) default: icon options: icon, text
- Word (text) default: API
- Title (text) default: 
- Text (text) default: A short explanation that appears when visitors hover or tap.
- Side (enum(top, bottom, left, right)) default: top options: top, bottom, left, right
- Gap (number) default: 8
- Delay (number) default: 100
- Icon (object) default: info options: info, question
- Word Style (object) default: #111114 options: dotted, dashed, solid, none
- Word Font (font)
- Tooltip (object) default: #111114
- Tooltip Font (font)
- On Canvas (boolean) default: False — Shows the tooltip on the canvas so you can style it.

## Tips

- Use the Word type to explain a single underlined word inside a paragraph.
- Keep the text under 140 characters.
- Set the Side so the tooltip never covers the next line of copy.

## Accessibility and motion

- The component ships with keyboard focus styles and aria labels where they are needed.
- Animations pause off-screen with IntersectionObserver and respect prefers-reduced-motion.
- If you change colors, keep 4.5:1 contrast for body text and 3:1 for UI boundaries.

Source list: https://www.framer.com/marketplace/components/info-tooltip/

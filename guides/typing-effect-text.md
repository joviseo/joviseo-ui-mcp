# Typing Effect Text

A headline that types out your phrases one character at a time, then moves on to the next.

- Tier: free
- Category: text
- Install (Framer Marketplace): https://www.framer.com/marketplace/components/typing-effect-text/

## When to use

- Hero headlines that rotate through two or three phrases
- Terminal or developer-style landing pages

## When not to use

- SEO-critical H1 text (keep the main keyword in a static line)
- Paragraphs longer than a short phrase

## Install steps

1. Open https://www.framer.com/marketplace/components/typing-effect-text/ and press Get (it is free).
2. Add the component to your Framer project, then drag it onto the page canvas.
3. Select it and set the options in the right-hand Property panel.
4. Preview and publish.

## Property controls

- Prefix (text) default: We design 
- Phrases (array) default: ['websites.', 'brands.', 'products.']
- Tag (enum(h1, h2, h3, p, span)) default: h2 options: h1, h2, h3, p, span
- Type Speed (number) default: 70
- Delete Speed (number) default: 40
- Pause (number) default: 1.5
- Loop (boolean) default: True
- Reserve Width (boolean) default: True
- Align (enum(left, center, right)) default: left options: left, center, right
- Cursor (object) default: True
- Font (font)
- Text (color) default: #111111
- Typed Text (color) default: #7C5CFF

## Tips

- Turn Reserve Width on so the layout does not jump between phrases.
- Keep phrases similar in length.
- Turn Loop off when there are only two phrases and the page is calm.

## Accessibility and motion

- The component ships with keyboard focus styles and aria labels where they are needed.
- Animations pause off-screen with IntersectionObserver and respect prefers-reduced-motion.
- If you change colors, keep 4.5:1 contrast for body text and 3:1 for UI boundaries.

Source list: https://www.framer.com/marketplace/components/typing-effect-text/

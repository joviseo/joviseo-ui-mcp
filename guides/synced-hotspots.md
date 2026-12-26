# Synced Hotspots

Markers on an image that open a card, with a list beside it that stays in sync.

- Tier: free
- Category: media
- Install (Framer Marketplace): https://www.framer.com/marketplace/components/synced-hotspots/

## When to use

- Product diagrams with numbered parts
- Floor plans, maps or annotated screenshots

## When not to use

- Photo galleries without annotations
- More than 8 hotspots on one image

## Install steps

1. Open https://www.framer.com/marketplace/components/synced-hotspots/ and press Get (it is free).
2. Add the component to your Framer project, then drag it onto the page canvas.
3. Select it and set the options in the right-hand Property panel.
4. Preview and publish.

## Property controls

- Type (enum(image, list)) default: image options: image, list
- Group (text) default: hotspots
- Image (responsiveimage)
- Ratio (enum(auto, 16:9, 3:2, 4:3, 1:1, 3:4)) default: auto options: auto, 16:9, 3:2, 4:3, 1:1, 3:4
- Radius (number) default: 16
- Hotspots (array) default: 50
- Open On (enum(click, hover)) default: click options: click, hover
- Open First (number) default: 0 — The hotspot that starts open. 0 means none.
- Markers (object) default: number options: number, dot, plus
- Card (object) default: 260
- List (object) default: active options: active, always, never
- Title Font (font)
- Text Font (font)
- Link Label (text) default: Learn more
- Links (boolean) default: False

## Tips

- Number the markers in reading order (left to right, top to bottom).
- Give every hotspot a short title; the list beside the image is what people scan.
- Set Ratio to match your image so markers stay on the right spot at every width.

## Accessibility and motion

- The component ships with keyboard focus styles and aria labels where they are needed.
- Animations pause off-screen with IntersectionObserver and respect prefers-reduced-motion.
- If you change colors, keep 4.5:1 contrast for body text and 3:1 for UI boundaries.

Source list: https://www.framer.com/marketplace/components/synced-hotspots/

# Synced Accordion

Image panels where one opens wide and the rest fold, with text elsewhere on the page that follows.

- Tier: free
- Category: media
- Install (Framer Marketplace): https://www.framer.com/marketplace/components/synced-accordion/

## When to use

- Service or feature panels that open one at a time
- Image-heavy menus or location panels

## When not to use

- FAQ lists (use a text FAQ component instead)
- Pages with more than 6 panels

## Install steps

1. Open https://www.framer.com/marketplace/components/synced-accordion/ and press Get (it is free).
2. Add the component to your Framer project, then drag it onto the page canvas.
3. Select it and set the options in the right-hand Property panel.
4. Preview and publish.

## Property controls

- Type (enum(panels, text, progress)) default: panels options: panels, text, progress
- Group (text) default: accordion
- Panels (array) default: 
- Open On (enum(hover, click)) default: hover options: hover, click
- Start (number) default: 1
- Autoplay (number) default: 0 — Seconds on each panel. 0 turns it off.
- Height (number) default: 480
- Folded Width (number) default: 72
- Gap (number) default: 10
- Radius (number) default: 24
- Stack Below (number) default: 640 — When narrower than this, the panels stack vertically.
- Row Height (number) default: 60 — Height of a folded panel when stacked.
- Shade (object) default: #0B0B10
- Text (color) default: #FFFFFF
- Timer Bar (color) default: #FFFFFF
- Numbers (boolean) default: True
- Title Font (font)
- Folded Font (font)
- Font (font)
- Link Label (text) default: View project
- Links (boolean) default: False
- Label (text) default: Projects — Read out by screen readers.
- Shows (enum(title, caption, counter)) default: title options: title, caption, counter
- Color (color) default: #111114
- Separator (text) default:  / 
- Numbers (boolean) default: True
- Bar (object) default: #E9E9EE

## Tips

- Use the same Group name for the accordion and any text block that should follow the open panel.
- Set Start to the panel that best sells the idea; visitors rarely open the first one manually.
- Turn Autoplay off on pages where motion should stay quiet; keep it on for product tours.

## Accessibility and motion

- The component ships with keyboard focus styles and aria labels where they are needed.
- Animations pause off-screen with IntersectionObserver and respect prefers-reduced-motion.
- If you change colors, keep 4.5:1 contrast for body text and 3:1 for UI boundaries.

Source list: https://www.framer.com/marketplace/components/synced-accordion/

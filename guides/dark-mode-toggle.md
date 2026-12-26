# Dark Mode Toggle

Visitors choose Light, Dark or System, and the whole site switches. Their choice is saved.

- Tier: free
- Category: utility
- Install (Framer Marketplace): https://www.framer.com/marketplace/components/dark-mode-toggle/

## When to use

- Sites with a light and a dark theme already designed
- Long-reading pages where visitors pick a theme

## When not to use

- Sites with only one theme
- Pages whose sections use fixed image backgrounds

## Install steps

1. Open https://www.framer.com/marketplace/components/dark-mode-toggle/ and press Get (it is free).
2. Add the component to your Framer project, then drag it onto the page canvas.
3. Select it and set the options in the right-hand Property panel.
4. Preview and publish.

## Property controls

- Type (enum(switch, button, segmented)) default: switch options: switch, button, segmented
- Default (enum(system, light, dark)) default: system options: system, light, dark
- Remember (boolean) default: True
- System (boolean) default: True
- Text (boolean) default: False
- Labels (object) default: Light
- Height (number) default: 36
- Icon Size (number) default: 16
- Radius (number) default: 999
- Inset (number) default: 3
- Font (font)
- Light Colors (object)
- Dark Colors (object)
- Transition (transition)

## Tips

- Set Default to System so first-time visitors match their OS.
- Name your two color variables the same in both themes so components follow the switch.
- Keep Remember on; returning visitors keep their choice.

## Accessibility and motion

- The component ships with keyboard focus styles and aria labels where they are needed.
- Animations pause off-screen with IntersectionObserver and respect prefers-reduced-motion.
- If you change colors, keep 4.5:1 contrast for body text and 3:1 for UI boundaries.

Source list: https://www.framer.com/marketplace/components/dark-mode-toggle/

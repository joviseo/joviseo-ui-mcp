#!/usr/bin/env python3
"""Build the 10 free component guides (guides/<id>.md) from manifest + property-controls.json.

The text only describes public free components (Marketplace pages and their public module).
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WS = os.path.abspath(os.path.join(ROOT, '..', '..'))
manifest = json.load(open(os.path.join(WS, 'work', 'ui-arc-playbook', 'manifest.json'), encoding='utf-8'))
controls = json.load(open(os.path.join(ROOT, 'data', 'property-controls.json'), encoding='utf-8'))
free = [x for x in manifest if x['tier'] == 'free']

EXTRA = {
    'reading-progress-bar': {
        'when_to_use': ['Long blog posts and guides', 'Docs pages with a sticky top bar'],
        'when_not_to_use': ['Pages that already show a table of contents and reading time', 'Single-screen landing pages'],
        'tips': ['Set the height to 3 to 4px; thicker reads as an ad bar.', 'Use "center" Grow From on symmetrical layouts.', 'Turn Smooth off if you already run a scroll-driven animation next to it.'],
    },
    'text-scramble-button': {
        'when_to_use': ['CTA buttons that should feel playful', 'Portfolio contact buttons'],
        'when_not_to_use': ['Checkout or payment buttons where the label must stay readable', 'Buttons whose label is longer than 24 characters'],
        'tips': ['Keep the scrambled run under 500ms; longer feels broken.', 'Set the Hover Text to the final label so the button keeps its width.', 'Use the Link field so hover-only effects still work on touch (tap opens the link).'],
    },
    'magnetic-pull-button': {
        'when_to_use': ['One primary hero button', 'A "Get the pass" or "Book a call" button that should draw the eye'],
        'when_not_to_use': ['Forms with several adjacent buttons', 'Mobile-only sections (the pull is a pointer effect)'],
        'tips': ['Strength around 0.2 to 0.35 feels responsive; higher feels jumpy.', 'Keep Range near the button size so it does not react from across the section.', 'Use the spring defaults first, then soften the stiffness before raising damping.'],
    },
    'typing-effect-text': {
        'when_to_use': ['Hero headlines that rotate through two or three phrases', 'Terminal or developer-style landing pages'],
        'when_not_to_use': ['SEO-critical H1 text (keep the main keyword in a static line)', 'Paragraphs longer than a short phrase'],
        'tips': ['Turn Reserve Width on so the layout does not jump between phrases.', 'Keep phrases similar in length.', 'Turn Loop off when there are only two phrases and the page is calm.'],
    },
    'dark-mode-toggle': {
        'when_to_use': ['Sites with a light and a dark theme already designed', 'Long-reading pages where visitors pick a theme'],
        'when_not_to_use': ['Sites with only one theme', 'Pages whose sections use fixed image backgrounds'],
        'tips': ['Set Default to System so first-time visitors match their OS.', 'Name your two color variables the same in both themes so components follow the switch.', 'Keep Remember on; returning visitors keep their choice.'],
    },
    'info-tooltip': {
        'when_to_use': ['Pricing footnotes and plan limits', 'Inline explanations of jargon inside a sentence'],
        'when_not_to_use': ['Critical legal text that must always be visible', 'Touch-only layouts with long tooltip text'],
        'tips': ['Use the Word type to explain a single underlined word inside a paragraph.', 'Keep the text under 140 characters.', 'Set the Side so the tooltip never covers the next line of copy.'],
    },
    'synced-hotspots': {
        'when_to_use': ['Product diagrams with numbered parts', 'Floor plans, maps or annotated screenshots'],
        'when_not_to_use': ['Photo galleries without annotations', 'More than 8 hotspots on one image'],
        'tips': ['Number the markers in reading order (left to right, top to bottom).', 'Give every hotspot a short title; the list beside the image is what people scan.', 'Set Ratio to match your image so markers stay on the right spot at every width.'],
    },
    'synced-accordion': {
        'when_to_use': ['Service or feature panels that open one at a time', 'Image-heavy menus or location panels'],
        'when_not_to_use': ['FAQ lists (use a text FAQ component instead)', 'Pages with more than 6 panels'],
        'tips': ['Use the same Group name for the accordion and any text block that should follow the open panel.', 'Set Start to the panel that best sells the idea; visitors rarely open the first one manually.', 'Turn Autoplay off on pages where motion should stay quiet; keep it on for product tours.'],
    },
    'liquid-preloader': {
        'when_to_use': ['Portfolio and brand sites where the first screen sets the mood', 'A site with a single heavy hero image'],
        'when_not_to_use': ['Repeat visits (leave "skip returning visitors" on)', 'Checkout, docs or any page whose job is speed'],
        'tips': ['Keep Min Time under 1.2s so the loader never delays a fast page.', 'Use a short Status Text instead of a percentage if the site does not measure real progress.', 'Test with throttled network; the wave should finish with the page, not before it.'],
    },
    'living-landscape': {
        'when_to_use': ['A hero background with a desert or travel theme', 'Story sections that change with daylight'],
        'when_not_to_use': ['Text-dense sections that need a quiet background', 'Pages on low-end phones (the canvas is a live drawing)'],
        'tips': ['Keep the text block over the sky area where the layers are calmest.', 'Turn the Caravan off for a cleaner backdrop behind a headline.', 'Set Time to Auto so the sky follows the visitor\'s local hour, or pin it to Dusk for a fixed brand look.'],
    },
}

def fmt_type(c):
    t = c['type']
    if t == 'Enum' and c.get('options'):
        return f"enum({', '.join(str(o) for o in c['options'])})"
    if t == 'Number':
        return 'number'
    if t == 'Color':
        return 'color'
    if t == 'Boolean':
        return 'boolean'
    if t == 'String':
        return 'text'
    if t == 'Image':
        return 'image'
    return t.lower()

out_dir = os.path.join(ROOT, 'guides')
for item in free:
    cid = item['id']; ex = EXTRA[cid]; ctl = controls.get(cid) or []
    lines = [f"# {item['name']}", '', item['summary'], '',
             f"- Tier: free", f"- Category: {item['category']}",
             f"- Install (Framer Marketplace): {item['framer_marketplace_url']}", '']
    lines += ['## When to use', ''] + [f"- {w}" for w in ex['when_to_use']] + ['']
    lines += ['## When not to use', ''] + [f"- {w}" for w in ex['when_not_to_use']] + ['']
    lines += ['## Install steps', '',
              f"1. Open {item['framer_marketplace_url']} and press Get (it is free).",
              '2. Add the component to your Framer project, then drag it onto the page canvas.',
              '3. Select it and set the options in the right-hand Property panel.',
              '4. Preview and publish.', '']
    lines += ['## Property controls', '']
    for c in ctl:
        d = '' if c.get('default') is None else f" default: {c['default']}"
        opt = f" options: {', '.join(map(str, c.get('options') or []))}" if c.get('options') else ''
        note = f" — {c['note']}" if c.get('note') else ''
        lines.append(f"- {c['name']} ({fmt_type(c)}){d}{opt}{note}")
    lines += ['', '## Tips', ''] + [f"- {t}" for t in ex['tips']] + ['']
    lines += ['## Accessibility and motion', '',
              '- The component ships with keyboard focus styles and aria labels where they are needed.',
              '- Animations pause off-screen with IntersectionObserver and respect prefers-reduced-motion.',
              '- If you change colors, keep 4.5:1 contrast for body text and 3:1 for UI boundaries.', '',
              f"Source list: https://www.framer.com/marketplace/components/{cid}/", '']
    open(os.path.join(out_dir, f'{cid}.md'), 'w', encoding='utf-8').write('\n'.join(lines))
    print('wrote', cid, len(ctl), 'controls')

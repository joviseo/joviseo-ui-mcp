#!/usr/bin/env python3
"""Read Property Controls of the 10 free components from their public Framer module files.

Source: the free component's public Marketplace page links to its Framer module URL,
which re-exports the module from framerusercontent.com. The compiled module contains the
addPropertyControls({...}) call; we parse top-level control entries (title/type/defaultValue/options).

Output: data/property-controls.json  { "<component-id>": [ {"name","type","default","options"?,"note"?}, ... ] }
Nothing here is paid content: these are public free components.
"""
import json, os, re, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
manifest = json.load(open(os.path.join(ROOT, '..', 'ui-arc-playbook', 'manifest.json'), encoding='utf-8'))
free = [x for x in manifest if x['tier'] == 'free']

CANDIDATE = {
    'reading-progress-bar': 'Reading-Progress-Bar-jSSaev.js@SMSGgZyalH2dbJHvBEca',
    'text-scramble-button': 'TextScrambleHoverButton-jL2oCU.js@5bLsK63Npw0BVTIczMOC',
    'magnetic-pull-button': 'MagneticPullButton-GnZhDn.js@piYCOY0ORbXN6gT3xwgu',
    'typing-effect-text': 'TypingLoopText-PSFtA4.js@nPUsOzmYnjVIpZnjsqey',
    'dark-mode-toggle': 'SystemThemeToggle-jM5bNp.js@vcYk6tmtvZukHtQi14Qo',
    'info-tooltip': 'HoverInfoTooltip-dJccnX.js@nLgGEtWUvfcjYHqem8kQ',
    'synced-hotspots': 'SyncedImageHotspots-Q3IkCs.js@iTguwymQKsOKbZumCNWB',
    'synced-accordion': 'SyncedPanelAccordion-gm6wUA.js@hawL2FBVcWUuTw0ME768',
    'liquid-preloader': 'LiquidPreloader-7sU8TZ.js@1LS8niCYSADKZd9lj84z',
    'living-landscape': 'LivingLandscapeLite-5j5dJp.js@Cz7WnAGR39fR7pAcqoY7',
}


def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    return urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'replace')


def find_object(src, start):
    depth = 0
    i = start
    instr = None
    esc = False
    while i < len(src):
        c = src[i]
        if instr:
            if esc:
                esc = False
            elif c == '\\':
                esc = True
            elif c == instr:
                instr = None
        else:
            if c in '"\'`':
                instr = c
            elif c == '{':
                depth += 1
            elif c == '}':
                depth -= 1
                if depth == 0:
                    return src[start:i + 1]
        i += 1
    return None


def split_top(obj):
    inner = obj[1:-1]
    parts = []
    depth = 0
    instr = None
    esc = False
    cur = []
    for c in inner:
        if instr:
            cur.append(c)
            if esc:
                esc = False
            elif c == '\\':
                esc = True
            elif c == instr:
                instr = None
        else:
            if c in '"\'`':
                instr = c
                cur.append(c)
            elif c in '{[(':
                depth += 1
                cur.append(c)
            elif c in '}])':
                depth -= 1
                cur.append(c)
            elif c == ',' and depth == 0:
                parts.append(''.join(cur))
                cur = []
            else:
                cur.append(c)
    if ''.join(cur).strip():
        parts.append(''.join(cur))
    return parts


def js_str(s):
    try:
        return json.loads(s)
    except Exception:
        return s.strip('"\'`')


def parse_controls(js):
    m = re.search(r'addPropertyControls\([^,]+,\s*\{', js)
    if not m:
        return None
    obj = find_object(js, js.index('{', m.start()))
    if not obj:
        return None
    out = []
    for part in split_top(obj):
        mm = re.match(r'\s*["\']?([\w$]+)["\']?\s*:\s*\{', part)
        if not mm:
            continue
        key = mm.group(1)
        body = part
        title = re.search(r'title\s*:\s*("(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\'|`(?:[^`\\]|\\.)*`)', body)
        typ = re.search(r'type\s*:\s*ControlType\.(\w+)', body)
        default = re.search(r'defaultValue\s*:\s*("(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\'|true|false|-?[\d.]+|\[[^\]]*\])', body)
        desc = re.search(r'description\s*:\s*("(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\')', body)
        opts = re.search(r'options\s*:\s*(\[[^\]]*\])', body)
        rec = {
            'key': key,
            'name': js_str(title.group(1)) if title else key,
            'type': typ.group(1) if typ else 'Unknown',
            'default': js_str(default.group(1)) if default else None,
        }
        if opts:
            try:
                rec['options'] = json.loads(opts.group(1).replace("'", '"'))
            except Exception:
                rec['options'] = opts.group(1)
        if desc:
            d = js_str(desc.group(1))
            if 'joviseo' not in d.lower():
                rec['note'] = d
        out.append(rec)
    return out


result = {}
for item in free:
    cid = item['id']
    cand = CANDIDATE[cid]
    try:
        w = get('https://framer.com/' + 'm/' + cand)
        m = re.search(r'https://framerusercontent\.com/modules/[^\s"\']+\.js', w)
        if not m:
            raise RuntimeError('no module url in wrapper')
        mod = get(m.group(0))
        controls = parse_controls(mod)
        result[cid] = controls
        print(cid, len(controls or []), [c['name'] for c in (controls or [])])
    except Exception as e:
        print(cid, 'ERROR', e)
        result[cid] = None

json.dump(result, open(os.path.join(ROOT, 'data', 'property-controls.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

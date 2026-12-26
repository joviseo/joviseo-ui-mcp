# Color rules

- Use semantic tokens (`--background`, `--surface`, `--foreground`, `--text-secondary`, `--border`, `--accent`, `--success`, `--warning`, `--danger`). Never raw hex inside components.
- Flat solid surfaces. Dark bases: `#000000`, `#131209`, `#181818`, `#1F1F1F`, `#272727`, `#313131`. No decorative gradients or glows behind text.
- Accent only for active, selected or emphasized data. Status color is always paired with a text label.
- Contrast: 4.5:1 for body text, 3:1 for large text and UI boundaries. Check light and dark themes separately.
- One accent color per page. Do not introduce a second accent for decoration.

# Asset Sources

| Asset group | Source | Acquisition result |
|---|---|---|
| JoyFund specifications | https://github.com/Andrick-T/joyfund-design-system | Inspected recursive `main` tree and relevant Markdown/JSON specifications |
| Lucide icons | https://github.com/lucide-icons/lucide/tree/main/icons | SVG source files retrieved from `raw.githubusercontent.com/lucide-icons/lucide/main/icons/` |
| Original placeholder illustrations | Authored for this package | Created locally; not official JoyFund artwork |
| Color tokens | `04-visual-foundations/color-system.md`; `05-design-tokens/primitives/colors.json` | Values exported into `tokens/colors.css` |
| Typography | `04-visual-foundations/typography.md` | Family names documented; binary acquisition not completed |
| Stock photography | Unsplash / Pexels / Pixabay | Not acquired; external binary host DNS unavailable in build environment |

## Lucide source convention
Each included icon is named with the official Lucide filename convention and preserves its 24×24 viewBox, `currentColor`, 2px stroke, round caps and joins. Exact icon names that could not be retrieved from the current Lucide source are omitted and listed in `icons/README.md`.

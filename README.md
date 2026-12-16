# WalletLens — Complete Feature List & Release Notes

Public static site hosted on GitHub Pages for WalletLens on iPhone and iPad:
https://myoka-software.github.io/walletlens-changelog/

## Structure

- `index.html` — Semantic HTML5 shell and Open Graph metadata
- `styles/main.css` — Apple Support editorial stylesheet with light/dark design tokens
- `scripts/app.js` — Zero-dependency, DOM-safe declarative renderer
- `data/content.js` — Single-source metadata (`meta`) and localized content catalog

## Localization

Supports all 9 WalletLens languages via `?lang=` (with browser fallback and English default):
`en`, `ru`, `uk`, `de`, `es`, `fr`, `it`, `ja`, `pl`.

## Adding Future Releases (e.g. 2.1)

1. Open `data/content.js`.
2. Update `meta.latestVersion` to update localized meta descriptions across all 9 locales, and update `meta.minIOS` / `meta.minIPadOS` if minimum OS requirements change — this updates the system requirements block across all 9 locales automatically.
3. Prepend a new release object to each locale’s `releases` array:
   - `version`: `"2.1"` (or optional custom `heading`)
   - `date` and optional `isoDate`
   - `groups`: array of `{ audience: "business" | "pro" | "all", items: [...] }` (or custom `title`)
   - optional `footnote` for OS-specific requirements
4. Commit and push to `main` — GitHub Pages publishes automatically. Zero HTML, CSS, or JavaScript edits required.

# WalletLens — Complete Feature List & Release Notes

Public static site hosted on GitHub Pages for WalletLens iOS:
https://myoka-software.github.io/walletlens-changelog/

## Localization

Supports all 9 WalletLens languages via `?lang=` (with browser fallback and English default):
`en`, `ru`, `uk`, `de`, `es`, `fr`, `it`, `ja`, `pl`.

## Adding Future Releases (e.g. 2.1)

1. Open `data/content.js`.
2. Prepend a new release object to each locale's `releases` array (`heading`, `date`, and `groups` with optional `badge: "business" | "pro"` and plain-text `items`).
3. Commit and push to `main` — GitHub Pages publishes automatically. Zero icon or HTML/CSS edits needed.

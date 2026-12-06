# WalletLens — Complete Feature List & Release Notes

Public static site hosted on GitHub Pages for WalletLens iOS:
https://myoka-software.github.io/walletlens-changelog/

## Localization

Supports all 9 WalletLens languages via the `?lang=` query parameter (with browser fallback and English default):
`en`, `ru`, `uk`, `de`, `es`, `fr`, `it`, `ja`, `pl`.

Examples:
- English: `https://myoka-software.github.io/walletlens-changelog/?lang=en`
- Russian: `https://myoka-software.github.io/walletlens-changelog/?lang=ru`

## Adding Future Releases (e.g. 2.1)

1. Open `data/content.js`.
2. Update `heroVersion` and prepend a new release object inside each locale's `releases` array.
3. Commit and push to `main` — GitHub Pages publishes automatically.

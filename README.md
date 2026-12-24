# Petal

A daily check-in app for iPhone. Each day is a flower, and each petal fills in as you log something: a gym photo, your step count, food notes, water and medicine.

- **Install:** open the site in Safari, tap Share, then Add to Home Screen. Open it from the icon.
- **Private:** everything you log stays on your phone. There is no server or account.
- **Steps:** the number is read from your screenshot on the phone itself.
- **Backup:** Settings > Save a backup.

Plain HTML, CSS and JavaScript with no build step. The app is `index.html`. When you change it, bump the `petal-v…` cache name in `sw.js`.

The files in `ocr/` come from other projects. See `ocr/NOTICE.md`.

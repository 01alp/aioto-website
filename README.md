# AIOTO website

Bilingual static website (English and Turkish) for Cloudflare Pages.

## Deploy to Cloudflare Pages

- Framework preset: None
- Build command: leave empty
- Build output directory: `/` (or `.` if the dashboard requires a relative path)
- Root directory: leave empty
- No build or deploy command is required. This is a static Pages project.

The repository root must contain `index.html`, `assets/`, `en/`, and `tr/`.

## Before publishing

1. Open `assets/js/main.js`.
2. Replace `YOUR_EMAIL_ADDRESS` with the real contact email address.
3. Review both privacy pages (`en/privacy.html` and `tr/gizlilik.html`) and add the legal business identity/contact details. The current text is a starter template, not legal advice.
4. Review all service descriptions and company claims to ensure they accurately describe the services AIOTO offers.

## Languages

- `/en/` English
- `/tr/` Türkçe
- `/` redirects using the browser language (English fallback).

No build tools, packages, frameworks, or server-side code are required.

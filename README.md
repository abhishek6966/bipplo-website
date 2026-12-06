# Bipplo — official landing page

A polished, motion-rich **static website** for the Bipplo Chrome extension. It uses the five original feature graphics and the real Bipplo mascot/logo. No framework, build tools, API keys, or hosting backend are required.

## What's inside

- `index.html` — complete single-page marketing website: hero, product features, interactive product tour, steps, supported ATS platforms, FAQs, CTA and footer.
- `styles.css` — visual style, gradients, responsive layout, animations, and reduced-motion support.
- `site.js` — scroll reveal, image transitions, demo carousel, swipe controls, mobile navigation, progress bar, and accessibility state.
- `assets/` — five supplied product graphics and extracted official Bipplo logo, mascot, favicon, social preview.
- `.nojekyll` — GitHub Pages static asset handling.
- `404.html` — branded not-found page.

## Publish to GitHub Pages (without a domain)

1. Create a public GitHub repository, for example `bipplo-website`.
2. Extract this ZIP and upload **the contents** to the repository root: `index.html`, `styles.css`, `site.js`, `assets/`, `.nojekyll`, and `404.html`.
3. Commit the files to your default `main` branch.
4. Open **Settings → Pages → Build and deployment** and choose **Deploy from a branch**, `main`, `/(root)`.
5. After Pages publishes, open `https://YOUR_GITHUB_USERNAME.github.io/bipplo-website/` (use your own repo name). All links to internal assets are relative, so the site works under any project path.

> Note: GitHub Pages sometimes takes a short time to publish an updated commit. Check your repository's **Actions** or **Pages** settings for status.

## Add `bipplo.com` later

1. In your repository's **Settings → Pages**, set your custom domain to `bipplo.com`.
2. Set the domain DNS records to GitHub Pages as shown in GitHub's official documentation. Verify the domain and enable **Enforce HTTPS** when available.
3. GitHub Pages normally writes a `CNAME` file for the custom domain; keep it in the repository after changing the Pages domain.
4. Update Open Graph image and website URL metadata to absolute production links (`https://bipplo.com/assets/social-preview.jpg`) for best link previews.
5. Confirm your Chrome Web Store developer website and privacy policy links point to the intended live addresses after migration.

Do not add a `CNAME` file while the site is still hosted at your temporary github.io URL.

## Installation link

Verified Chrome Web Store listing (as shared by the publisher):

https://chromewebstore.google.com/detail/bipplo/dgkgecadafbmbdmpddgjmhajmnpcajlh

**Important:** The older link ending `...mmpcajlh` in prior drafts is different. This site uses the actual link supplied and verified in December 2026: `...mnpcajlh`.

## Live privacy policy

Current listed policy: https://abhishek6966.github.io/bipplo-privacy/

**Action required:** The published policy currently exposes a contact placeholder and appears to describe older/broader permissions. Review and correct it to reflect the exact published extension build before linking users to it as your authoritative privacy notice. The website links to the presently published URL rather than inventing a new policy.

The support email is the public developer email displayed on the Chrome Web Store listing. Change the `mailto:` links in `index.html` if you want a separate address for support.

## Adjust the site

- Typography/colors: change CSS variables at the top of `styles.css`.
- Images and slide names: edit the `assets/` files and the corresponding image elements; labels are in `site.js`.
- CTAs: edit the store URL in `index.html` if your published extension changes ID.
- Privacy/support: edit footer and FAQ links in `index.html`.
- All animations respect OS `prefers-reduced-motion` settings.
- The product images are visual concepts, **not certified screenshots of live extension UI**. Site copy avoids fabricated user counts or unsupported claims.

## Verify before sharing

- Test on desktop and mobile; check the five image transitions, arrow buttons, swiping, menu, FAQs and links.
- Check that the privacy policy accurately describes the current shipping extension.
- Confirm the browser store link opens the published extension.
- Do not place secrets, user resumes, real application data, analytics tokens or backend keys in this public static repository.

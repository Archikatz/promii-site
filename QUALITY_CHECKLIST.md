# Promii.co — Quality Checklist (premio-ready)

Criteria from product owner feedback + modern high-end site standards.
Use this for every audit pass. Fix only what fails; never break working flows.

## A. Global chrome & navigation
- [ ] Header or topbar present on every public page (or intentional exception: Arcade theater, Studio loader)
- [ ] Footer slot `[data-promii-footer]` filled by `site-shell.js` on verticals
- [ ] No **dual headers** (`.hf-header` + `.pm-bar` at once)
- [ ] Mobile: reachable nav (☰, pm-menu, or visible links)
- [ ] Brand drop / fluid menu available on home (`home-ui-fix.js`) without blocking content
- [ ] Links resolve (no 404 on primary nav targets)

## B. Language (ES / EN)
- [ ] Persistent lang via `promii-lang` / `promii_lang_v3` + `document.documentElement.lang`
- [ ] Visible ES / EN control on major pages
- [ ] Static chrome uses `data-i18n-es` + `data-i18n-en` (or page JS dictionary)
- [ ] Toggle updates visible titles, leads, CTAs without full reload
- [ ] Long-form content that must translate (Fractalia chapters) has `_en` fields and re-renders on lang change
- [ ] Default visible language remains Spanish when unset

## C. Theme
- [ ] Light / dark toggle works and persists (`promii-theme`)
- [ ] Theme applies to body / chrome without broken contrast on key CTAs

## D. Arcade `/games/`
- [ ] Protocols grid + category + difficulty filters work
- [ ] Theater open/close works
- [ ] **Single** rating UI after close: modal with selectable stars (not native `prompt`)
- [ ] No second rating dialog behind the modal
- [ ] Rank / sound / rate controls respond
- [ ] ES/EN controls on arcade chrome

## E. Editorial / Fractalia
- [ ] `/editorial/libro.html?libro=fractalia` loads chapters
- [ ] EN toggle shows English titles + bodies for available chapters
- [ ] Toon episode loader handles empty/error in both languages

## F. Performance & reliability
- [ ] Primary routes HTTP 200
- [ ] Critical JS/CSS not 404
- [ ] Cache-bust query params on frequently patched assets (`?v=`)
- [ ] Studio may use dual-CDN loader if full page exceeds push limits — loader must recover or fail with link home
- [ ] `prefers-reduced-motion` respected where canvases run

## G. Content & UX polish
- [ ] Hero + primary CTA legible on mobile
- [ ] Forms have clear required fields / feedback (contact, bitácora subscribe when MailerLite IDs set)
- [ ] No broken placeholder stubs left as the only content on high-traffic pages
- [ ] Sitemap covers main verticals

## H. Regression rule
- [ ] After any fix: hard-refresh the touched route on mobile + desktop
- [ ] Confirm ES→EN→ES round-trip on that route
- [ ] Confirm no console-breaking error that blocks interaction

---
Owner reviews offline; agent continues against this list until feedback lands.

# Digit Duo — legacy URL compatibility

The public privacy policy, terms and support pages are now hosted by Primisia:

- https://primisia.com/digit-duo/legal/privacy-policy.html
- https://primisia.com/digit-duo/legal/terms-of-service.html
- https://primisia.com/digit-duo/legal/support.html#account-deletion

All 13 languages are available there. This former GitHub Pages site only redirects
old document URLs to the corresponding Primisia language and document, preserving
query parameters and the account-deletion fragment. Without JavaScript, the visible
link remains usable. No authentication or extra tracking is added.

Canonical sources and the mobile JSON generator have moved to
`Data-Marc/primisia-aura`, directory `scripts/digit-duo/legal/`. Do not edit the old
locale sources here or use them to regenerate mobile content. They are retained as
historical source material only.

To regenerate these compatibility pages: `node tools/generate-redirects.mjs .`.
Only publish after checking that all canonical Primisia destinations are live.

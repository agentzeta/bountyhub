# BountyHub

A static, transparent prototype for comparing technical bounties without fabricating live listings.

Open `docs/index.html` directly or serve with `python3 -m http.server --directory docs 8000`. The bundled entries are explicitly marked sample data. Search, filters, deadline states and JSON export run entirely in the browser. No login, submissions or payments are implemented.

## Verification

`python3 -m unittest discover -s tests -v` checks the sample schema and deadline-state rules. Browser smoke test: `python3 tests/browser_smoke.py` when Chromium and Playwright are available.

## Publishing

The Pages workflow deploys `docs/`. Repository settings must permit GitHub Actions as the Pages source.

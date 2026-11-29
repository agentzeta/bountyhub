# BountyHub

A static, transparent prototype for comparing technical bounties by evidence required, deadline and reward.

**Live site:** https://agentzeta.github.io/bountyhub/

The bundled entries are explicitly marked sample data. Search, filters, deadline states and JSON export run entirely in the browser. No login, submissions, escrow or payments are implemented.

## Run locally

Open `docs/index.html` directly or run:

```bash
python3 -m http.server --directory docs 8000
```

## Verification

`python3 -m unittest discover -s tests -v` checks the sample schema and deadline-state rules. Browser smoke test: `python3 tests/browser_smoke.py` when Chromium and Playwright are available.

## Publishing

The Pages workflow deploys `docs/` and requests Pages enablement through GitHub Actions.

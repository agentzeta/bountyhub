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


## Product flow

1. Load a versioned catalogue of opportunities.
2. Filter by deadline, reward, eligibility and evidence required.
3. Inspect the submission checklist and source status.
4. Export the visible records as JSON for independent review.

The prototype does not scrape sites, apply on a user's behalf or assert that a listing remains open. Every production record should retain its official source URL, observed-at time, deadline time zone, eligibility evidence and last reviewer.

## Listing schema

A listing is expected to distinguish the programme name, organiser, official URL, deadline and time zone, reward form, eligible applicants, required artifacts, judging criteria, verification state and source-observation time. Unknown fields remain unknown; they are not inferred from social posts.

## Trust and safety model

- Official programme pages outrank reposts and directories.
- A deadline without a time zone is displayed as incomplete.
- Sample records are visibly labelled.
- Export preserves source and verification fields.
- No wallet, credentials, customer documents or application answers are collected by this static prototype.
- No escrow, judging, payout or dispute-resolution claim is made.

## Repository map

| Path | Purpose |
|---|---|
| `docs/index.html` | static browser application |
| `tests/` | schema, deadline-state and optional browser checks |
| `.github/workflows/` | static Pages deployment |

## Contribution standard

A new listing should cite the organiser's official page and include the observation date. Pull requests should avoid copying protected application text and should identify fields that could not be verified.

## Contact

Arifa Khan · frontierstack@proton.me

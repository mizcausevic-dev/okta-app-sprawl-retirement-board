# Okta App Sprawl Retirement Board

Okta App Sprawl Retirement Board is a Kinetic Gain platform-signal repo for **Okta**. It turns synthetic identity cost and risk signals into a board-ready view of exposure, savings, investment priority, and the story leaders can tell.

## Board question

> Which Okta apps should be retired, consolidated, or forced through access review?

## What it scores

- **Dormant SAML app with active assignments** — app sprawl; owner: Identity engineering; next action: Retire or justify active assignments
- **Orphaned admin group** — privilege; owner: IAM governance; next action: Remove orphaned admin group and document exception
- **Duplicate app license lane** — cost; owner: SaaS finance; next action: Consolidate duplicate app estate and recover unused licenses

## Run locally

`ash
npm test
npm start
npm start -- --json
`

## Example output

`	ext
# Okta App Sprawl Retirement Board
Okta: watch posture, risk score from synthetic signals, recoverable or protected value surfaced for executive review.
`

## Data posture

This repo uses synthetic demonstration data only. It does not connect to live Okta tenants, export customer records, or store credentials.

## Portfolio connection

- Platform signal: $(System.Collections.Hashtable.Platform)
- Domain: $(System.Collections.Hashtable.Domain)
- Live surface family: [https://okta.kineticgain.com/](https://okta.kineticgain.com/)
- Apex: [https://kineticgain.com/](https://kineticgain.com/)
- Portfolio: [https://portfolio.kineticgain.com/](https://portfolio.kineticgain.com/)

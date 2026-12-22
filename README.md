# Coupon Command Center

Set your cash and get the best haul from this week's checked coupon deals, with a store-by-store checklist.

Live site: https://ivorywright-maker.github.io/coupon-command-center/

## How it updates

A scheduled Claude task checks the deals every Sunday and Wednesday morning and saves them to `data/deals.json`. Each save runs `scripts/check.mjs`. If the data passes, the site goes live with it. If it doesn't, the last good version stays up.

If the deals ever go more than five days without a refresh, this repo opens an issue called "Deals are late".

## Files

- `index.html`: the whole site
- `data/deals.json`: this week's deals
- `scripts/check.mjs`: checks the deals before they go live
- `img/`: logo (light, dark and one-line) and the 3D tag
- `sw.js`, `manifest.webmanifest`, `icons/`: offline copy and home screen icon
- `.github/workflows/site.yml`: check, publish and late alarm

## One deal

| Field | Meaning |
|---|---|
| `shelf` | Regular price for the whole deal |
| `pre` | Sale total before coupons |
| `pay` | Due at the register, before tax, with any can deposit |
| `back` | Rewards and rebates that come later, as `{label, amount}` |
| `area` | `adrian`, `toledo` or `online` |
| `exp` | Last day, or empty if none is posted |
| `group` | Deals that share one coupon or reward, so only one can be picked |

Independent guide. Not run by, paid by or connected to any store or brand named on the site.

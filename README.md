# Coupon Command Center

Type your ZIP code, set your cash and get the best haul from this week's checked coupon deals, with a store-by-store checklist and a tab for online deals.

Live site: https://ivorywright-maker.github.io/coupon-command-center/

## How it updates

A scheduled Claude task checks the deals every Sunday and Wednesday morning and saves them to `data/deals.json`. Each save runs `scripts/check.mjs`. If the data passes, the site goes live with it. If it doesn't, the last good version stays up.

If the deals ever go more than five days without a refresh, this repo opens an issue called "Deals are late".

## Help on the page

Every visit starts at $0 and asks how much you'd like to spend. "Continue my last trip" brings back the last amount and list. A trip with items ticked off, or opened on the Trip tab, stays as it was. "Watch how it works" plays the how-to video. Each "?" opens a short explanation by tap, keyboard or hover; the words are in `WHY` in `index.html`. If the layout changes a lot, the video needs filming again.

## Categories and super savers

The category buttons group the `cat` values: Food is "Food & snacks" and "Meat", Household is "Laundry & home" and "Home", and the rest match by name. A deal gets the orange tag when its real cost, after coupons and rewards, is 70% or more below the regular price, all the way down to free.

## Asking for a store

On the site, type a store in "Add any store". If it already has deals, they show up right away. If it doesn't, "Request its deals on GitHub" opens an issue here titled "Store request: NAME". The next refresh looks for that store's deals and closes the issue once they're on the site.

## Suggestions

The box at the bottom of the site opens an issue here titled "Deal tip", "Store request" or "Idea". Deal tips are checked against other sites before they go on the list. Ideas are passed to the owner.

## Files

- `index.html`: the whole site
- `data/deals.json`: this week's deals
- `data/zip/`: ZIP code to city and map point, split by the first digit
- `data/near/`: store map points for 27 chains, split into map squares, so the site can find the nearest store without sending the ZIP code anywhere
- `scripts/check.mjs`: checks the deals before they go live
- `img/`: logo (light, dark and one-line) and the 3D tag, plus the how-to video and its pictures (`how-to.mp4`, `how-to.webp`, `how-to-poster.webp`)
- `sw.js`, `manifest.webmanifest`, `icons/`: offline copy and home screen icon
- `.github/workflows/site.yml`: check, publish and late alarm

## One deal

| Field | Meaning |
|---|---|
| `shelf` | Regular price for the whole deal |
| `pre` | Sale total before coupons |
| `pay` | Due at the register, before tax, with Michigan's can deposit. The site takes the deposit out for other states |
| `back` | Rewards and rebates that come later, as `{label, amount}` |
| `area` | `store`, or `online` for the Online tab |
| `online` | `true` when a store deal can also be ordered online |
| `seen` | Online deals only: the day the price was read. They drop off after five days |
| `src`, `url` | The site or store page the deal was read on |
| `also` | Other sites that list the same price, as `{src, url}`. The site shows "2 sites agree" |
| `exp` | Last day, or empty if none is posted |
| `group` | Deals that share one coupon or reward, so only one can be picked |

## Data credits

Store locations: [All the Places](https://www.alltheplaces.xyz/) (CC0), December 2026. ZIP codes: the [zipcodes](https://www.npmjs.com/package/zipcodes) package, BSD license in `data/zip/LICENSE`. Sales tax: [Tax Foundation](https://taxfoundation.org/data/all/state/2026-sales-tax-rates-midyear/) state averages.

Independent guide. Not run by, paid by or connected to any store or brand named on the site.

# Reverse DCF Implied Growth Calculator

**Solve for the annual free cash flow growth rate that makes a simplified DCF valuation equal an entered share price.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-16a34a?style=for-the-badge)](https://shimrana00-ux.github.io/reverse-dcf-implied-growth/)
[![Free](https://img.shields.io/badge/Free-Open%20Access-0b3d2e?style=for-the-badge)](https://shimrana00-ux.github.io/reverse-dcf-implied-growth/)
[![MIT](https://img.shields.io/badge/License-MIT-111827?style=for-the-badge)](LICENSE)

**[▶ Open the reverse DCF calculator](https://shimrana00-ux.github.io/reverse-dcf-implied-growth/)**

## Inputs

- Share price
- Current free cash flow per share
- Discount rate
- Explicit forecast period (1–50 years)
- Terminal growth rate

## Method

The calculator uses bisection to solve for the annual explicit-period FCF growth rate (g) such that:

`Price = Σ[FCF₀ × (1+g)^t / (1+r)^t] + TV / (1+r)^N`

where terminal value is:

`TV = FCF₀ × (1+g)^N × (1+g_terminal) / (r − g_terminal)`

The solver checks whether the entered price can be matched within its supported growth range (−90% to 1,000% per year) instead of silently returning a boundary value.

## Important limitations

This is a simplified single-stage explicit growth plus Gordon-growth terminal value model. It assumes one constant annual FCF growth rate during the forecast period, a constant discount rate, and a perpetual terminal growth rate. It does not model dilution, debt/equity bridge adjustments, cash, changing margins, reinvestment needs, cyclicality, taxes, scenario probabilities, or uncertainty. FCF per share must be a positive input. The implied growth rate is highly sensitive to assumptions and is not a forecast or an investment recommendation.

## Run locally

Open `index.html` in a modern browser. No account or API key is required.

## Part of Eleanor Ridge

Browse the [Eleanor Ridge portfolio](https://shimrana00-ux.github.io/apex-stack/portfolio/).

## License

MIT — see [LICENSE](LICENSE).

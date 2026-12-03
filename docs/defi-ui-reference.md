# DeFi UI reference and application decisions

These sources are references for information hierarchy and interaction, not code or visual assets to copy. Aave Pro and Morpho Midnight have different protocol mechanics from this V3 demo; their market models must not be presented as V3 behavior.

- [Aave collateral help](https://www.aave.com/help/supplying/toggle-collateral-status): users manage collateral status for supplied assets and monitor health factor; the dashboard should show the collateral control near each supply and explain the consequence of changing it for the whole balance.
- [Aave Pro user guide](https://aave.com/blog/aave-pro-user-guide): the V4 guide describes an asset-to-market-to-action journey and a pre-confirmation position preview showing current and projected risk, rates and network fee. Apply the hierarchy to the V3 demo without importing V4 hubs, spokes or rate mechanics.
- [Morpho Market App documentation](https://docs.morpho.org/get-started/resources/apps/market/): makes the pair, network, collateral limit, oracle and available liquidity visible before the user acts. This demo should prominently show reserve identity, network, risk parameters and liquidity where relevant; it must not imply it offers fixed maturity or order-book borrowing.
- [Compound dashboard](https://app.compound.finance/): separates supply, borrow and borrowing capacity. Keep the four requested Aave-style asset tables and the separate borrowing-power view; distinguish the wallet's borrow capacity from reserve liquidity.

## Review checklist

- [ ] Show real wallet balance, supplied amount and debt without mixing personal capacity with pool liquidity.
- [ ] In each transaction, use a clear amount field, asset identity, maximum, USD estimate, explicit fee and a current-to-estimated risk change when supported by fresh data.
- [ ] Explain blocked actions in place, and distinguish a pending wallet request, submitted transaction, confirmed receipt, and failed request.
- [ ] Keep risk data understandable through text as well as color; show the eligibility boundary and do not imply an estimate guarantees execution.
- [ ] Use clear labels, focusable information controls, sufficient contrast and screen-size checks; avoid copying third-party branding or marketing-only layouts.
- [ ] Preserve correct Aave V3-specific behavior for collateral toggles, category eligibility and E-Mode.

The live external applications require client-side rendering and were not directly operated in this environment. Sources above include official product guidance; descriptions are not a claim that every current screen was visually inspected.

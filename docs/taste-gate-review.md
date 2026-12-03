# Taste Skill findings — dashboard applicability review

The 40 findings in `design/gate-findings.json` are the gate's third-round output for an earlier mockup snapshot. The three-round limit has been reached; the later changes below were not rechecked by the gate and **are not a gate pass**. Finding numbers refer to the order in that JSON file.

| Findings | Treatment and evidence |
| --- | --- |
| 1–2 (flush), 18 (section gaps) | These compare neighboring asset tables as vertically stacked marketing sections; dashboard cards are intentionally arranged in a two-column grid. Their internal padding remains visible in the mockups. No claim of a gate fix. |
| 3 (sample label) | Retained intentionally: the pictures use example values and the market uses test tokens controlled by an administrator. Removing that disclosure would misrepresent the product. |
| 4, 36–38 (visuals) | These are interactive asset tables, not marketing feature sections. The mockups contain demo asset icons and actual UI rows; adding decorative photographs or a second UI mock would obscure financial information. |
| 5–7 (button styles) | The mockup's tinted secondary actions were changed to the standard secondary button. Different button heights remain for compact table actions. The gate has not verified the change. |
| 8 (copy) | Mockup row actions now say “View details”. The user interface should still provide a distinct accessible name identifying the asset for each repeated action. |
| 9, 29–33, 40 (edges and container) | Navigation padding was aligned with the main container in the desktop mockup. Individual cards retain internal padding and no framework-specific `.wrap` class is used. Recheck precise alignment visually at each viewport. |
| 10–17 (contrast) | Text, badge, icon and label colors were darkened. `node design/check-mockup.mjs` checks stat label contrast against white, and `ui/test/design-theme.mjs` checks the dUSD glyph contrast. Other color pairs still require an exhaustive contrast audit; the gate has not verified them. |
| 19 (repeated action) | Repeated details actions identify different assets in a data table; removing them would remove navigation for those rows. |
| 20–28, 34–35 (hero, sections, headings, moments) | Marketing-site rules requiring a full-screen hero, one heading per screen, and a decorative moment are unsuitable for a dense lending dashboard. The user explicitly requested multiple financial tables and positions together. |
| 39 (overflow) | The mockup checker covers all 101 illustrated states at 320px. This is independent of the gate and checks overflow, not every visual quality criterion. |

The current report embeds all historical findings rather than silently discarding them. This document explains the product decisions; it does not alter the gate's recorded result or assert every finding is resolved.

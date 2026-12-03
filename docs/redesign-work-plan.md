# Logic completion and visual design plan

The approved product scope is `spec.md` and the decisions recorded in the conversation. Work in this order:

1. Audit all protocol and wallet flows against the specification, including account/network changes, transaction receipts, collateral, E-Mode and liquidation. Record actual gaps, prioritize incorrect or unsafe behavior, and fix them with regression coverage and on-chain checks as appropriate.
2. Expand the specification into a screen and state inventory. Preserve the agreed details: four dashboard tables, LTV markers, network menu, token and aToken wallet actions, faucet, repayment source selection, liquidation and every transaction state. Separate actual network data from illustrative design data.
3. Use Taste Skill design guidance to create a cohesive application design and render desktop and mobile mockups with example data and token/network icons. Include every page and modal state in a single illustrated review document, with a numbered index and explanations. Do not represent mock values as live market data.
4. Review the illustrated document for completeness and legibility; make any missing states explicit. The existing interface remains a temporary testing harness for logic and is not the approved design.
5. After the user reviews the visuals, use the approved design to replace the existing UI and repeat browser and on-chain end-to-end tests. Do not claim the design was approved before that review.

Prior contract deployment: see `deployments/base-sepolia.json`. Tests that change the oracle must restore its original value even on failure. Never commit wallet credentials.

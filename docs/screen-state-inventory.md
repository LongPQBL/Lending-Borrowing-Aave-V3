# Visual review inventory

All product interface copy is English. Values below are illustrative and must be consistent across related mockups; the deployed demo has dETH and dUSD on Base Sepolia, not real ETH or USDT. Mockups must identify them as demo assets and must not present these figures as live chain data.

## Shared navigation and wallet

1. Navigation: Dashboard, Markets, Liquidations, Activity; faucet, network selector, wallet control. Network selector is one anchored dropdown divided into Mainnet and Testnet, with network icons and names; Base Sepolia is the only configured network.
2. Wallet connection modal: provider selection, no provider, connecting, rejected, failure, connected account. Connected account popover includes address, copy, block explorer and disconnect. Wrong network exposes a switch action.
3. Faucet modal: per-asset icon, symbol, available wallet balance, fixed claim amount, request, transaction pending, confirmed and failure; clearly show a network gas faucet link only when actually available.

## Dashboard

4. Disconnected/empty state: meaningful empty position tables and clear connect action.
5. Connected/populated state: Net worth, supply, borrow, available borrowing, health factor, E-Mode; a horizontal borrowing-power chart on a shared scale with current LTV, maximum LTV and liquidation threshold marked and labelled. Distinguish safe, approaching threshold and liquidatable states with text as well as color. No-debt health factor is a dash.
6. Four tables: Your supplies, Your borrows, Assets to supply, Assets to borrow. Each row includes full-color demo asset icon, name, symbol, appropriate values and actions; relevant numeric headings sort in both directions, including accessible mobile controls. Tables retain empty, loading, error and populated states.
7. Info controls explain APY, health factor, LTV, liquidation threshold, liquidation penalty and collateral on hover, keyboard focus and touch.

## Transactions

8. Supply modal: amount, USD equivalent, wallet balance, Max, active collateral status, Default and eligible E-Mode category with LTV, penalty, allowed borrow icons and incompatibility explanation, supply APY, current/projected health factor, estimated fee and review. Collateral use is changed separately for the entire asset balance.
9. Withdraw modal: amount, USD equivalent, wallet/supply balances, Max, liquidity, estimated effect on position and fee.
10. Borrow modal: amount, USD equivalent, available capacity, rate, health factor change, blocked reason if incompatible or unavailable, fee.
11. Repay modal: amount, debt, Max and source picker opened from token control with underlying wallet asset and aToken supply options; collateral impact when repaying with aTokens.
12. Shared transaction states for supply, withdraw, borrow and repay: empty, editable, invalid/over limit, reviewing, approval required, approval pending, final transaction review, wallet pending, confirmed with explorer link, rejected and failed. Preserve receipt tracking if modal closes.
13. Collateral modal: enable or disable the whole reserve supply, show effect, confirmation, pending, success and failure.
14. E-Mode modal: Default and category selections, active state, relevant collateral and borrow asset icons, LTV, threshold, penalty, incompatible debt explanation, estimated health-factor effect, confirmation and result states.

## Market and asset detail

15. Markets page: search, filtering, sorting, asset rows with market totals, APYs, available liquidity, details, supply and borrow. Include empty search, loading and failure.
16. Asset details: demo asset icon and symbol, Base Sepolia, price, supply and borrow statistics, rates, liquidity, risk parameters and connected position, supply and borrow actions. Contract links use icons. Add to wallet dropdown has underlying token and corresponding aToken entries. Charts only with a real source or clearly marked illustrative data.

## Liquidation and activity

17. Liquidations: bounded candidate list and freshness label, address lookup, empty/failed results, borrower details, health factor, debt and collateral. Liquidation modal includes debt and collateral pickers, amount, Max, aToken receipt switch, gross collateral, fee, net collateral, approval and transaction states, and changed/unsafe position error.
18. Activity: on-chain transactions with type, amount where available, status, timestamp or block, filter, ordering and explorer link. Locally recorded pending or rejected actions must be distinguished from confirmed on-chain events.

## Example scenario for design only

Use dETH price $2,000 and dUSD price $1.00; supplied 2 dETH ($4,000) and 1,000 dUSD ($1,000); borrowed 1,000 dUSD ($1,000). Net worth $4,000. Show any chart limits and health factor as explicitly illustrative values unless verified from the deployed parameters; never imply those figures were fetched from chain. Include desktop and narrow mobile samples, modal success and error, and an overview of all states even when shared components are reused.

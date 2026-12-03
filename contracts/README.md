# Testnet assets

`DemoToken` and `DemoPriceFeed` are intentionally permissionless or administratively adjustable test assets. Never deploy them for production value. Contract sources compile with the pinned Aave V3 Origin worktree; deployment addresses must be recorded after verified broadcast.

The source files are staged into the `scripts/` and `tests/` folders of the Aave Origin worktree before using Foundry. `protocol/` is a clean worktree pinned to commit `8305565ae342f1773c42cd2e4593f175fe5968a0`.

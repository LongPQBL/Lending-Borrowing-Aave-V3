// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;
import {MintableERC20} from '../src/contracts/mocks/tokens/MintableERC20.sol';

/// @notice Testnet-only faucet token. Anyone can mint; it has no real value.
contract DemoToken is MintableERC20 {
  constructor(string memory name_, string memory symbol_, uint8 decimals_) MintableERC20(name_, symbol_, decimals_) {}
  function faucet() external { mint(msg.sender, 1000 * 10 ** decimals()); }
}

/// @notice Test-only price feed for reproducing liquidations; owner controls price.
contract DemoPriceFeed {
  address public immutable owner;
  int256 private price;
  constructor(int256 initialPrice, address owner_) { require(initialPrice > 0); owner = owner_; price = initialPrice; }
  function decimals() external pure returns (uint8) { return 8; }
  function latestAnswer() external view returns (int256) { return price; }
  function setPrice(int256 newPrice) external { require(msg.sender == owner && newPrice > 0); price = newPrice; }
}

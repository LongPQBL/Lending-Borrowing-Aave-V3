// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;
import {Test} from 'forge-std/Test.sol';
import {DemoToken, DemoPriceFeed} from '../scripts/DemoAssets.sol';

contract DemoAssetsTest is Test {
  function testFaucetMintsConfiguredDecimals() external {
    DemoToken token = new DemoToken('Demo USD', 'dUSD', 6);
    address user = address(123);
    vm.prank(user); token.faucet();
    assertEq(token.balanceOf(user), 1000e6);
  }
  function testOnlyOwnerCanUpdatePositiveOraclePrice() external {
    DemoPriceFeed feed = new DemoPriceFeed(2000e8, address(this));
    vm.prank(address(123)); vm.expectRevert(); feed.setPrice(1000e8);
    vm.expectRevert(); feed.setPrice(0);
    feed.setPrice(1000e8);
    assertEq(feed.latestAnswer(), 1000e8);
  }
}

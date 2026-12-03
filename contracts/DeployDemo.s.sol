// SPDX-License-Identifier: BUSL-1.1
pragma solidity ^0.8.27;
import {Script} from 'forge-std/Script.sol';
import {console} from 'forge-std/console.sol';
import {AaveV3BatchOrchestration} from '../src/deployments/projects/aave-v3-batched/AaveV3BatchOrchestration.sol';
import '../src/deployments/interfaces/IMarketReportTypes.sol';
import {ConfiguratorInputTypes} from '../src/contracts/protocol/libraries/types/ConfiguratorInputTypes.sol';
import {IDefaultInterestRateStrategyV2} from '../src/contracts/interfaces/IDefaultInterestRateStrategyV2.sol';
import {DemoToken, DemoPriceFeed} from './DemoAssets.sol';

contract DeployDemo is Script {
  function run() external {
    require(block.chainid == 84532, 'Base Sepolia only');
    address admin = msg.sender;
    Roles memory roles = Roles(admin, admin, admin);
    MarketConfig memory config;
    config.marketId = 'Aave Demo Base Sepolia'; config.providerId = 8080;
    config.oracleDecimals = 8; config.flashLoanPremium = 5;
    DeployFlags memory flags; flags.l2 = true;
    MarketReport memory report;
    vm.startBroadcast();
    report = AaveV3BatchOrchestration.deployAaveV3(admin, roles, config, flags, report);
    DemoToken eth = new DemoToken('Demo Ether', 'dETH', 18);
    DemoToken usd = new DemoToken('Demo Dollar', 'dUSD', 6);
    DemoPriceFeed ethFeed = new DemoPriceFeed(2000e8, admin);
    DemoPriceFeed usdFeed = new DemoPriceFeed(1e8, admin);
    address[] memory assets = new address[](2); assets[0] = address(eth); assets[1] = address(usd);
    address[] memory sources = new address[](2); sources[0] = address(ethFeed); sources[1] = address(usdFeed);
    IAaveOracle(report.aaveOracle).setAssetSources(assets, sources);
    ConfiguratorInputTypes.InitReserveInput[] memory reserves = new ConfiguratorInputTypes.InitReserveInput[](2);
    bytes memory rates = abi.encode(IDefaultInterestRateStrategyV2.InterestRateData(8000,100,400,6000));
    reserves[0] = ConfiguratorInputTypes.InitReserveInput(report.aToken, report.variableDebtToken, address(eth), 'Demo Aave Ether', 'adETH', 'Demo Variable Debt Ether', 'vdETH', '', rates);
    reserves[1] = ConfiguratorInputTypes.InitReserveInput(report.aToken, report.variableDebtToken, address(usd), 'Demo Aave Dollar', 'adUSD', 'Demo Variable Debt Dollar', 'vdUSD', '', rates);
    IPoolConfigurator cfg = IPoolConfigurator(report.poolConfiguratorProxy);
    cfg.initReserves(reserves);
    cfg.configureReserveAsCollateral(address(eth), 7500, 8000, 10500);
    cfg.configureReserveAsCollateral(address(usd), 7500, 8000, 10500);
    cfg.setReserveBorrowing(address(eth), true); cfg.setReserveBorrowing(address(usd), true);
    cfg.setEModeCategory(1, 9000, 9300, 10250, 'Demo correlated', false);
    cfg.setAssetCollateralInEMode(address(eth), 1, true); cfg.setAssetCollateralInEMode(address(usd), 1, true);
    cfg.setAssetBorrowableInEMode(address(eth), 1, true); cfg.setAssetBorrowableInEMode(address(usd), 1, true);
    vm.stopBroadcast();
    console.log('POOL', report.poolProxy); console.log('CONFIGURATOR', report.poolConfiguratorProxy);
    console.log('ORACLE', report.aaveOracle); console.log('ETH', address(eth)); console.log('USD', address(usd));
    console.log('ETH_FEED', address(ethFeed)); console.log('USD_FEED', address(usdFeed));
  }
}

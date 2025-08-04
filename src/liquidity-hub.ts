import {
  AssetsLimitSet as AssetsLimitSetEvent,
  Deposit as DepositEvent,
  DepositProfit as DepositProfitEvent,
  TotalAssetsAdjustment as TotalAssetsAdjustmentEvent,
  Withdraw as WithdrawEvent,
  LiquidityHub
} from "../generated/LiquidityHub/LiquidityHub"
import {
  AssetsLimitSet,
  Deposit,
  DepositProfit,
  TotalAssetsAdjustment,
  Withdraw
} from "../generated/schema"
import { BigInt } from "@graphprotocol/graph-ts"

export function handleAssetsLimitSet(event: AssetsLimitSetEvent): void {
  let entity = new AssetsLimitSet(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.oldLimit = event.params.oldLimit
  entity.newLimit = event.params.newLimit

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleDeposit(event: DepositEvent): void {
  let entity = new Deposit(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.sender = event.params.sender
  entity.owner = event.params.owner
  entity.assets = event.params.assets
  entity.shares = event.params.shares

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleDepositProfit(event: DepositProfitEvent): void {
  let entity = new DepositProfit(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.caller = event.params.caller
  entity.assets = event.params.assets

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  // custom filed "totalAssets" used for apy calculation
  const liquidityHubContract = LiquidityHub.bind(event.address)
  const totalAssetsResult = liquidityHubContract.try_totalAssets()
  entity.totalAssets = totalAssetsResult.reverted ? BigInt.zero() : totalAssetsResult.value

  entity.save()
}

export function handleTotalAssetsAdjustment(
  event: TotalAssetsAdjustmentEvent
): void {
  let entity = new TotalAssetsAdjustment(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.oldAssets = event.params.oldAssets
  entity.newAssets = event.params.newAssets

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleWithdraw(event: WithdrawEvent): void {
  let entity = new Withdraw(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.sender = event.params.sender
  entity.receiver = event.params.receiver
  entity.owner = event.params.owner
  entity.assets = event.params.assets
  entity.shares = event.params.shares

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

import { newMockEvent } from "matchstick-as"
import { ethereum, Address, BigInt } from "@graphprotocol/graph-ts"
import {
  AssetsLimitSet,
  Deposit,
  DepositProfit,
  TotalAssetsAdjustment,
  Withdraw
} from "../generated/LiquidityHub/LiquidityHub"

export function createAssetsLimitSetEvent(
  oldLimit: BigInt,
  newLimit: BigInt
): AssetsLimitSet {
  let assetsLimitSetEvent = changetype<AssetsLimitSet>(newMockEvent())

  assetsLimitSetEvent.parameters = new Array()

  assetsLimitSetEvent.parameters.push(
    new ethereum.EventParam(
      "oldLimit",
      ethereum.Value.fromUnsignedBigInt(oldLimit)
    )
  )
  assetsLimitSetEvent.parameters.push(
    new ethereum.EventParam(
      "newLimit",
      ethereum.Value.fromUnsignedBigInt(newLimit)
    )
  )

  return assetsLimitSetEvent
}

export function createDepositEvent(
  sender: Address,
  owner: Address,
  assets: BigInt,
  shares: BigInt
): Deposit {
  let depositEvent = changetype<Deposit>(newMockEvent())

  depositEvent.parameters = new Array()

  depositEvent.parameters.push(
    new ethereum.EventParam("sender", ethereum.Value.fromAddress(sender))
  )
  depositEvent.parameters.push(
    new ethereum.EventParam("owner", ethereum.Value.fromAddress(owner))
  )
  depositEvent.parameters.push(
    new ethereum.EventParam("assets", ethereum.Value.fromUnsignedBigInt(assets))
  )
  depositEvent.parameters.push(
    new ethereum.EventParam("shares", ethereum.Value.fromUnsignedBigInt(shares))
  )

  return depositEvent
}

export function createDepositProfitEvent(
  caller: Address,
  assets: BigInt
): DepositProfit {
  let depositProfitEvent = changetype<DepositProfit>(newMockEvent())

  depositProfitEvent.parameters = new Array()

  depositProfitEvent.parameters.push(
    new ethereum.EventParam("caller", ethereum.Value.fromAddress(caller))
  )
  depositProfitEvent.parameters.push(
    new ethereum.EventParam("assets", ethereum.Value.fromUnsignedBigInt(assets))
  )

  return depositProfitEvent
}

export function createTotalAssetsAdjustmentEvent(
  oldAssets: BigInt,
  newAssets: BigInt
): TotalAssetsAdjustment {
  let totalAssetsAdjustmentEvent =
    changetype<TotalAssetsAdjustment>(newMockEvent())

  totalAssetsAdjustmentEvent.parameters = new Array()

  totalAssetsAdjustmentEvent.parameters.push(
    new ethereum.EventParam(
      "oldAssets",
      ethereum.Value.fromUnsignedBigInt(oldAssets)
    )
  )
  totalAssetsAdjustmentEvent.parameters.push(
    new ethereum.EventParam(
      "newAssets",
      ethereum.Value.fromUnsignedBigInt(newAssets)
    )
  )

  return totalAssetsAdjustmentEvent
}

export function createWithdrawEvent(
  sender: Address,
  receiver: Address,
  owner: Address,
  assets: BigInt,
  shares: BigInt
): Withdraw {
  let withdrawEvent = changetype<Withdraw>(newMockEvent())

  withdrawEvent.parameters = new Array()

  withdrawEvent.parameters.push(
    new ethereum.EventParam("sender", ethereum.Value.fromAddress(sender))
  )
  withdrawEvent.parameters.push(
    new ethereum.EventParam("receiver", ethereum.Value.fromAddress(receiver))
  )
  withdrawEvent.parameters.push(
    new ethereum.EventParam("owner", ethereum.Value.fromAddress(owner))
  )
  withdrawEvent.parameters.push(
    new ethereum.EventParam("assets", ethereum.Value.fromUnsignedBigInt(assets))
  )
  withdrawEvent.parameters.push(
    new ethereum.EventParam("shares", ethereum.Value.fromUnsignedBigInt(shares))
  )

  return withdrawEvent
}

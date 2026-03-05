"use client"

import { useEffect, useMemo, useState } from "react"
import { RadioGroup } from "@headlessui/react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

import { HttpTypes } from "@medusajs/types"
import { Heading, Text, Button } from "@medusajs/ui"
import { CheckCircleSolid, Loader } from "@medusajs/icons"

import { setShippingMethod } from "@lib/data/cart"
import { calculatePriceForShippingOption } from "@lib/data/fulfillment"
import { convertToLocale } from "@lib/util/money"

import ErrorMessage from "@modules/checkout/components/error-message"
import Divider from "@modules/common/components/divider"
import MedusaRadio from "@modules/common/components/radio"

type ShippingProps = {
  cart: HttpTypes.StoreCart
  availableShippingMethods: HttpTypes.StoreCartShippingOption[] | null
}

const Shipping: React.FC<ShippingProps> = ({
  cart,
  availableShippingMethods,
}) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const isOpen = searchParams.get("step") === "delivery"

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [shippingMethodId, setShippingMethodId] = useState<string | null>(
    cart.shipping_methods?.at(-1)?.shipping_option_id || null
  )
  const [priceMap, setPriceMap] = useState<Record<string, number>>({})

  /**
   * 🔹 Filter Shipping Methods
   * Using `any` to avoid strict relation typing issues in Medusa v2
   */
  const shippingMethods = useMemo(() => {
    return availableShippingMethods?.filter(
      (sm: any) =>
        sm?.service_zone?.fulfillment_set?.type !== "pickup"
    ) || []
  }, [availableShippingMethods])

  const pickupMethods = useMemo(() => {
    return availableShippingMethods?.filter(
      (sm: any) =>
        sm?.service_zone?.fulfillment_set?.type === "pickup"
    ) || []
  }, [availableShippingMethods])

  /**
   * 🔹 Calculate dynamic shipping prices
   */
  useEffect(() => {
    if (!shippingMethods.length) return

    const calculated = shippingMethods.filter(
      (sm) => sm.price_type === "calculated"
    )

    if (!calculated.length) return

    const fetchPrices = async () => {
      const results = await Promise.allSettled(
        calculated.map((sm) =>
          calculatePriceForShippingOption(sm.id, cart.id)
        )
      )

      const map: Record<string, number> = {}

      results.forEach((res) => {
        if (res.status === "fulfilled" && res.value) {
          map[res.value.id] = res.value.amount
        }
      })

      setPriceMap(map)
    }

    fetchPrices()
  }, [cart.id, shippingMethods])

  /**
   * 🔹 Set shipping method
   */
  const handleSetShippingMethod = async (id: string) => {
    try {
      setError(null)
      setIsLoading(true)
      setShippingMethodId(id)

      await setShippingMethod({
        cartId: cart.id,
        shippingMethodId: id,
      })
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = () => {
    router.push(`${pathname}?step=delivery`, { scroll: false })
  }

  const handleSubmit = () => {
    router.push(`${pathname}?step=payment`, { scroll: false })
  }

  return (
    <div className="bg-white">
      <div className="flex justify-between mb-6">
        <Heading level="h2" className="text-3xl-regular flex items-center gap-2">
          Delivery
          {!isOpen && cart.shipping_methods?.length ? (
            <CheckCircleSolid />
          ) : null}
        </Heading><br />
        <p className="text-sm text-ui-fg-muted"><b>Free delivery above order of 499</b></p>

        {!isOpen && cart.shipping_methods?.length ? (
          <button
            onClick={handleEdit}
            className="text-ui-fg-interactive"
          >
            Edit
          </button>
        ) : null}
      </div>

      {isOpen ? (
        <>
          {/* Shipping Methods */}
          <RadioGroup
            value={shippingMethodId}
            onChange={(value) => value && handleSetShippingMethod(value)}
          >
            {shippingMethods.map((option) => {
              const price =
                option.price_type === "flat"
                  ? option.amount
                  : priceMap[option.id]

              return (
                <RadioGroup.Option
                  key={option.id}
                  value={option.id}
                  className="flex justify-between items-center border rounded px-6 py-4 mb-3 cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <MedusaRadio
                      checked={shippingMethodId === option.id}
                    />
                    <span>{option.name}</span>
                  </div>

                  <div>
                    {price ? (
                      convertToLocale({
                        amount: price,
                        currency_code: cart.currency_code,
                      })
                    ) : (
                      <Loader />
                    )}
                  </div>
                </RadioGroup.Option>
              )
            })}
          </RadioGroup>

          {/* Pickup Methods */}
          {pickupMethods.length > 0 && (
            <div className="mt-8">
              <Text className="mb-4 font-medium">
                Pick up from store
              </Text>

              <RadioGroup
                value={shippingMethodId}
                onChange={(value) =>
                  value && handleSetShippingMethod(value)
                }
              >
                {pickupMethods.map((option) => (
                  <RadioGroup.Option
                    key={option.id}
                    value={option.id}
                    className="flex justify-between items-center border rounded px-6 py-4 mb-3 cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <MedusaRadio
                        checked={shippingMethodId === option.id}
                      />
                      <span>{option.name}</span>
                    </div>

                    <div>
                      {convertToLocale({
                        amount: option.amount!,
                        currency_code: cart.currency_code,
                      })}
                    </div>
                  </RadioGroup.Option>
                ))}
              </RadioGroup>
            </div>
          )}

          <ErrorMessage error={error} />

          <Button
            className="mt-6"
            size="large"
            onClick={handleSubmit}
            isLoading={isLoading}
            disabled={!shippingMethodId}
          >
            Continue to payment
          </Button>
        </>
      ) : (
        cart.shipping_methods?.length ? (
          <Text>
            {cart.shipping_methods.at(-1)?.name}{" "}
            {convertToLocale({
              amount: cart.shipping_methods.at(-1)?.amount!,
              currency_code: cart.currency_code,
            })}
          </Text>
        ) : null
      )}

      <Divider className="mt-8" />
    </div>
  )
}

export default Shipping
import { Suspense } from "react"

import { listRegions } from "@lib/data/regions"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { StoreRegion } from "@medusajs/types"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <div className="fixed top-0 w-full z-50 backdrop-blur-md bg-[#fdf6f3]/60">
      <header className="mx-auto max-w-7xl px-6">
        <nav className="relative flex items-center justify-between h-20 md:h-24">

          {/* LEFT */}
          <div className="flex items-center gap-6">
            <SideMenu/>
          </div>

          {/* CENTER — ABSOLUTE CENTERED BRAND */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <LocalizedClientLink
              href="/"
              className="text-2xl md:text-4xl font-light tracking-[0.15em] text-[#3a2e2e] transition hover:text-[#d8a7b1]"
              data-testid="nav-store-link"
            >
              NVA.Homes
            </LocalizedClientLink>
          </div>          
          <br></br>

          {/* RIGHT */}
          <div className="flex items-center gap-6">



            <Suspense
              fallback={
                <LocalizedClientLink
                  href="/cart"
                  className="px-5 py-2 rounded-full bg-[#f6e7e4]/80 text-[#3a2e2e] text-sm transition hover:bg-[#d8a7b1] hover:text-white"
                  data-testid="nav-cart-link"
                >
                  Cart
                </LocalizedClientLink>
              }
            >
              <div className="px-5 py-2 rounded-full bg-[#f6e7e4]/80 text-[#3a2e2e] text-sm transition hover:bg-[#d8a7b1] hover:text-white">
                <CartButton />
              </div>
            </Suspense>

          </div>
        </nav>
      </header>
    </div>
  )
}
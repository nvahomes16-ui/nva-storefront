import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function Footer() {
  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  return (
    <footer className="bg-[#f8f3ee] border-t border-[#e8e1da] mt-0">
      <div className="max-w-7xl mx-auto px-6 py-20">

        {/* About Section */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-2xl font-light tracking-[0.3em] uppercase text-[#2d2a26] mb-6">
            NVA.Homes
          </h2>

          <p className="text-sm text-[#6b665f] leading-relaxed">
            NVA.Homes is a modern home décor brand offering over 150+
            thoughtfully designed bedsheets crafted for comfort,
            elegance and everyday living. Inspired by Instagram
            aesthetics and warm interiors, our pieces are made to
            elevate your bedroom experience.
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Quick Links */}
          <div>
            <h4 className="text-sm uppercase tracking-widest text-[#b08d57] mb-6">
              Quick Links
            </h4>

            <ul className="space-y-3 text-sm text-[#6b665f]">
              <li>
                <LocalizedClientLink href="/about" className="hover:text-[#2d2a26] transition">
                  About Us
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/contact" className="hover:text-[#2d2a26] transition">
                  Contact
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/support" className="hover:text-[#2d2a26] transition">
                  Support
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink href="/returns" className="hover:text-[#2d2a26] transition">
                  Return Policy
                </LocalizedClientLink>
              </li>
            </ul>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm uppercase tracking-widest text-[#b08d57] mb-6">
              Shop
            </h4>

            <ul className="space-y-3 text-sm text-[#6b665f]">
              {collections?.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <LocalizedClientLink
                    href={`/collections/${c.handle}`}
                    className="hover:text-[#2d2a26] transition"
                  >Store
                    {c.title}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm uppercase tracking-widest text-[#b08d57] mb-6">
              Connect
            </h4>

            <ul className="space-y-3 text-sm text-[#6b665f]">
              <li>
                <a
                  href="https://instagram.com/nva.homes"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#2d2a26] transition"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/+918708561246"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#2d2a26] transition"
                >
                  WhatsApp Support
                </a>
              </li>
              <li>
                <LocalizedClientLink href="/account" className="hover:text-[#2d2a26] transition">
                  My Account
                </LocalizedClientLink>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-[#e8e1da] text-sm text-[#8b7e74] flex flex-col md:flex-row justify-between items-center gap-4">
          <span>
            © {new Date().getFullYear()} NVA.Homes — All Rights Reserved
          </span>

          <span>
            Crafted with comfort ✨
          </span>
        </div>

      </div>
    </footer>
  )
}
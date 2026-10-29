"use client"

import Link from "next/link"
import { useMemo, useState } from "react"

const categories = [
  "All",
  "Accounts",
  "Social",
  "Games",
  "Generators",
  "Methods",
  "Spoofers",
  "VPN",
  "Boosting",
  "FiveM",
  "Counter Strike 2",
  "Valorant",
  "Rainbow Six Siege",
  "Fortnite",
  "Minecraft",
  "Roblox (Robux's)",
  "Rust",
  "Supercell",
  "Emails",
  "AI's",
]

const products = [
  {
    id: 1,
    name: "FiveM Spoofer",
    image: "/images/fivem-spoofer.jpg",
    minPrice: "1.65",
    maxPrice: "19.90",
    stock: 79,
    category: "FiveM",
  },
  {
    id: 2,
    name: "Gaming Account",
    image: "/images/gaming-account.jpg",
    minPrice: "5.00",
    maxPrice: "25.00",
    stock: 42,
    category: "Accounts",
  },
]

export default function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState("Accounts")
  const [keyword, setKeyword] = useState("")

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory

      const matchesKeyword = product.name
        .toLowerCase()
        .includes(keyword.toLowerCase().trim())

      return matchesCategory && matchesKeyword
    })
  }, [selectedCategory, keyword])

  return (
    <>
      <section className="max-w-[60%] mx-auto text-white">
        <div className="space-y-6 rounded-2xl border border-white/10 bg-slate-950/80 p-5 sm:p-6 mb-6">
          <div>
            <label
              htmlFor="product-search"
              className="mb-4 block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Keyword
            </label>

            <input
              id="product-search"
              type="search"
              placeholder="Search products..."
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-wider text-slate-300">
              Category
            </p>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const isActive = selectedCategory === category

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`rounded-full px-5 py-2.5 text-sm transition-colors duration-150 cursor-pointer hover: ${
                      isActive
                        ? "bg-blue-500 text-white"
                        : "bg-white/5 text-slate-200 hover:bg-[#0085ff]/20"
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              className="group overflow-hidden rounded-xl border border-white/10 bg-[#0a1029] transition duration-300 hover:border-blue-500/60 cursor-pointer"
              href={"/product"}
            >
              <div className="relative aspect-[1.65/1] overflow-hidden border-b border-cyan-400 bg-[#071a35]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold text-white">
                  {product.name}
                </h3>

                <div className="mt-2 flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-sky-400">
                    €{product.minPrice} - €{product.maxPrice}
                  </p>

                  <p className="whitespace-nowrap text-sm text-gray-400">
                    {product.stock} in stock
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

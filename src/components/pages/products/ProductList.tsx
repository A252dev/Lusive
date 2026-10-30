"use client"

import Image from "next/image"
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
  {
    id: 3,
    name: "Valorant Accounts",
    image: "/images/valorant-account.jpg",
    minPrice: "2.50",
    maxPrice: "49.90",
    stock: 125,
    category: "Valorant",
  },
  {
    id: 4,
    name: "Fortnite Accounts",
    image: "/images/fortnite-account.jpg",
    minPrice: "4.99",
    maxPrice: "59.90",
    stock: 34,
    category: "Fortnite",
  },
  {
    id: 5,
    name: "Minecraft Accounts",
    image: "/images/minecraft-account.jpg",
    minPrice: "3.50",
    maxPrice: "15.00",
    stock: 86,
    category: "Minecraft",
  },
  {
    id: 6,
    name: "Roblox Robux",
    image: "/images/roblox-robux.jpg",
    minPrice: "1.99",
    maxPrice: "29.99",
    stock: 200,
    category: "Roblox (Robux's)",
  },
  {
    id: 7,
    name: "CS2 Accounts",
    image: "/images/cs2-account.jpg",
    minPrice: "5.00",
    maxPrice: "39.90",
    stock: 53,
    category: "Counter Strike 2",
  },
  {
    id: 8,
    name: "R6 Siege Accounts",
    image: "/images/r6-account.jpg",
    minPrice: "4.50",
    maxPrice: "35.00",
    stock: 28,
    category: "Rainbow Six Siege",
  },
  {
    id: 9,
    name: "Rust Accounts",
    image: "/images/rust-account.jpg",
    minPrice: "6.99",
    maxPrice: "45.00",
    stock: 61,
    category: "Rust",
  },
  {
    id: 10,
    name: "Social Media Accounts",
    image: "/images/social-account.jpg",
    minPrice: "1.50",
    maxPrice: "20.00",
    stock: 150,
    category: "Social",
  },
  {
    id: 11,
    name: "Email Accounts",
    image: "/images/email-account.jpg",
    minPrice: "0.99",
    maxPrice: "9.99",
    stock: 300,
    category: "Emails",
  },
  {
    id: 12,
    name: "VPN Subscription",
    image: "/images/vpn.jpg",
    minPrice: "2.99",
    maxPrice: "19.99",
    stock: 90,
    category: "VPN",
  },
  {
    id: 13,
    name: "Game Generator",
    image: "/images/generator.jpg",
    minPrice: "3.99",
    maxPrice: "24.99",
    stock: 45,
    category: "Generators",
  },
  {
    id: 14,
    name: "Game Boosting",
    image: "/images/boosting.jpg",
    minPrice: "5.99",
    maxPrice: "49.99",
    stock: 32,
    category: "Boosting",
  },
  {
    id: 15,
    name: "AI Premium Access",
    image: "/images/ai-premium.jpg",
    minPrice: "2.99",
    maxPrice: "15.99",
    stock: 70,
    category: "AI's",
  },
  {
    id: 16,
    name: "Gaming Methods",
    image: "/images/methods.jpg",
    minPrice: "4.99",
    maxPrice: "29.99",
    stock: 25,
    category: "Methods",
  },
  {
    id: 17,
    name: "Game Spoofer",
    image: "/images/spoofer.jpg",
    minPrice: "3.99",
    maxPrice: "19.99",
    stock: 48,
    category: "Spoofers",
  },
  {
    id: 18,
    name: "Supercell Accounts",
    image: "/images/supercell.jpg",
    minPrice: "2.99",
    maxPrice: "25.00",
    stock: 65,
    category: "Supercell",
  },
]

export default function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState("All")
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

  const clearFilters = () => {
    setSelectedCategory("All")
    setKeyword("")
  }

  return (
    <section className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 text-white mb-16">
      <div className="space-y-6 rounded-2xl border border-white/10 bg-slate-950/80 p-4 sm:p-6 mb-8">
        <div>
          <label
            htmlFor="product-search"
            className="mb-3 block text-xs font-medium uppercase tracking-wider text-slate-300"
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
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-300">
            Category
          </p>

          <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 scrollbar-hide">
            {categories.map((category) => {
              const isActive = selectedCategory === category

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`shrink-0 rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm transition-colors duration-150 cursor-pointer ${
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

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-white text-xl sm:text-2xl font-semibold">
            Our Products
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Showing {filteredProducts.length} products
          </p>
        </div>

        {(selectedCategory !== "All" || keyword !== "") && (
          <button
            onClick={clearFilters}
            className="text-sm text-[#0085FF] hover:text-white transition-colors cursor-pointer"
          >
            Clear filters ✕
          </button>
        )}
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/product`} // `/product/${product.id}`
              className="group overflow-hidden rounded-xl border border-white/10 bg-[#0a1029] transition duration-300 hover:border-blue-500/60 hover:-translate-y-1"
            >
              <div className="relative aspect-[1.65/1] overflow-hidden border-b border-cyan-400/40 bg-[#071a35]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <span className="absolute top-3 left-3 rounded-full bg-[#0085ff]/90 px-3 py-1 text-xs text-white backdrop-blur-sm">
                  {product.category}
                </span>

                <span className="absolute top-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs text-green-400 backdrop-blur-sm">
                  {product.stock > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <div className="p-4">
                <h3 className="text-base sm:text-lg font-semibold text-white transition-colors group-hover:text-[#0085FF]">
                  {product.name}
                </h3>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-sky-400">
                    €{product.minPrice} - €{product.maxPrice}
                  </p>

                  <p className="whitespace-nowrap text-xs sm:text-sm text-gray-400">
                    {product.stock} in stock
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-xs text-gray-400">View product</span>

                  <span className="text-[#0085FF] transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0a1029] py-16 px-5 text-center">
          <span className="text-4xl mb-4">🔍</span>

          <h3 className="text-white text-xl font-semibold">
            No products found
          </h3>

          <p className="text-gray-400 text-sm mt-2">
            Try changing your search keyword or selected category.
          </p>

          <button
            onClick={clearFilters}
            className="mt-5 rounded-xl bg-[#0085ff] px-5 py-2.5 text-sm text-white hover:bg-[#0865c5] transition-colors"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  )
}

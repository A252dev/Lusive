"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const links = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Pricing", href: "/pricing" },
  { name: "Reviews", href: "/reviews" },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="flex items-center">
      {links.map((link) => {
        const isActive = pathname === link.href

        return (
          <Link
            key={link.href}
            href={link.href}
            className={
              isActive
                ? "text-white font-afacad text-[22px] mx-10"
                : "text-[#fffc] font-afacad text-[22px] mx-10 hover:text-[#0085ff] duration-150"
            }
          >
            {link.name}
          </Link>
        )
      })}
    </nav>
  )
}

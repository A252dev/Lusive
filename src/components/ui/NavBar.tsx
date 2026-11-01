"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { MouseEventHandler } from "react"

const links = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Pricing", href: "/pricing" },
  { name: "Reviews", href: "/reviews" },
]

export default function Navbar({
  onLinkClick,
}: {
  onLinkClick: MouseEventHandler
}) {
  const pathname = usePathname()

  return (
    <nav className="w-full lg:w-auto">
      {" "}
      <ul className="flex flex-col items-center gap-5 lg:flex-row lg:gap-0">
        {" "}
        {links.map((link) => {
          const isActive = pathname === link.href

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onLinkClick}
                className={`
              font-afacad text-[22px] transition-colors duration-150
              lg:mx-6 xl:mx-10
              ${isActive ? "text-white" : "text-[#fffc] hover:text-[#0085ff]"}
            `}
              >
                {link.name}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Navbar from "../ui/NavBar"
import DashboardIcon from "../icons/DashboardIcon"
import CartIcon from "../icons/CartIcon"
import logo from "@/public/img/logo.webp"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="w-full mx-auto max-w-300 px-4 sm:px-6 py-6">
      <div className="flex items-center justify-between">
        <Link
          className="flex items-center shrink-0"
          href={"/"}
          onClick={() => setIsOpen(false)}
        >
          <Image src={logo} alt="Logo" width={54} height={36} />
          <span className="text-white font-conthrax text-2xl sm:text-4xl mx-2 sm:mx-4">
            LUSIVE
          </span>
        </Link>

        <div className="hidden lg:block">
          <Navbar onLinkClick={() => setIsOpen(false)} />
        </div>

        <div className="hidden lg:flex items-center">
          {/* <Link
            href="/cart"
            className="text-[#0085ff] flex items-center text-sm py-2 px-4 border border-[#0085ff] rounded-2xl mx-3 hover:text-white duration-150 hover:bg-[#0085ff] group"
          >
            <CartIcon className="group-hover:text-white" />
            Cart
          </Link> */}

          <Link
            href="/dashboard"
            className="bg-[#0085ff] flex items-center text-white text-sm py-2 px-4 rounded-2xl ml-3 hover:bg-[#0865c5] duration-150"
            onClick={() => setIsOpen(false)}
          >
            <DashboardIcon />
            Dashboard
          </Link>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white p-2"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden flex flex-col items-center gap-5 mt-6 py-6 border-t border-gray-700">
          <Navbar onLinkClick={() => setIsOpen(false)} />

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {/* <Link
              href="/cart"
              onClick={() => setIsOpen(false)}
              className="text-[#0085ff] flex items-center justify-center gap-2 text-sm py-3 px-6 border border-[#0085ff] rounded-2xl hover:text-white hover:bg-[#0085ff] duration-150"
            >
              <CartIcon className="group-hover:text-white" />
              Cart
            </Link> */}

            <Link
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              className="bg-[#0085ff] flex items-center justify-center gap-2 text-white text-sm py-3 px-6 rounded-2xl hover:bg-[#0865c5] duration-150"
            >
              <DashboardIcon />
              Dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

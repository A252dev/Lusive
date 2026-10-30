"use client"

import Link from "next/link"
import React, { useState } from "react"

const accountTypes = [
  "Account 2016",
  "Account 2017",
  "Account 2018",
  "Account 2019",
  "Account 2020",
  "Account 2021",
  "Account 2022",
  "Account 2023",
  "E-Mail Verified + Phone Verified",
  "Account 2024",
  "Account 2025",
  "4 Letters Nick E-Mail + SMS",
  "E-Mail Verified",
  "Account 2026",
  "3+ Months Aged E-Mail + Phone Verified",
  "1 Month Nitro + 2 Boosts + Phone Verified",
  "3 Month Nitro + 2 Boosts + Phone Verified",
]

const details = [
  "Full access & changeable credentials",
  "Email and/or phone verification depending on variant",
  "Private, unused & 100% safe",
  "Instant delivery right after purchase",
  "24-hour replacement warranty",
]

export default function ProductSection() {
  const [selected, setSelected] = useState("Account 2016")
  const [quantity, setQuantity] = useState(1)

  const price = 2.45

  return (
    <>
      <section className="min-h-screen text-white px-4 py-10 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-white/10 bg-[#080e20]/90 p-5 shadow-2xl md:p-8">
            <div className="flex justify-between mb-7">
              <h1 className="text-2xl font-semibold tracking-tight">
                Discord Accounts
              </h1>
              <Link
                href={"/products"}
                className="flex items-center text-xs font-medium uppercase text-[#0085ff] hover:text-[#0865c5] duration-150"
              >
                Back
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="rounded-xl border border-white/5 bg-[#080e20] p-5">
                <div className="mb-7">
                  <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-blue-400">
                    Purchase
                  </label>

                  <div className="flex items-center gap-2">
                    <div className="flex flex-1 items-center justify-between rounded-lg border border-blue-400/20 bg-[#101a30] px-4 py-3">
                      <span className="text-sm">{selected}</span>
                      <span className="text-xs text-gray-400">18 in Stock</span>
                    </div>

                    <div className="rounded-lg bg-emerald-400 px-4 py-3 text-sm font-bold text-[#04130e]">
                      € {price.toFixed(2)}
                    </div>
                  </div>
                </div>

                <div className="mb-7">
                  <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-blue-400">
                    Select Quantity
                  </label>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0085ff] text-xl transition hover:bg-[#0865c5] duration-150 cursor-pointer"
                    >
                      −
                    </button>

                    <span className="flex h-9 w-20 items-center justify-center rounded-full border border-white/10 bg-[#101a30]">
                      {quantity}
                    </span>

                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0085ff] text-xl transition hover:bg-[#0865c5] duration-150 cursor-pointer"
                    >
                      +
                    </button>

                    <button className="ml-auto rounded-full bg-[#0085ff] px-6 py-2.5 text-sm font-semibold transition hover:bg-[#0865c5] duration-150 cursor-pointer">
                      Purchase »
                    </button>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-blue-400">
                    Description
                  </h3>

                  <p className="mb-3 text-sm font-medium text-gray-200">
                    ● FA Discord Accounts – Full Access & Verified
                  </p>

                  <p className="text-sm leading-relaxed text-gray-400">
                    Secure, private, and fully verified Discord accounts ready
                    for real use or automation. Perfect for personal use, bots,
                    Nitro boosting, or business setups.
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="mb-3 text-sm font-medium">📋 Account Types</h3>

                  <div className="space-y-2 text-sm text-gray-400">
                    <p>▪ E-Mail Verified – Basic verified (2025)</p>
                    <p>▪ E-Mail + Phone Verified – Double verified (2025)</p>
                    <p>▪ 3+ Months Aged – Verified & aged for extra trust</p>
                    <p>▪ Year-Based Accounts – 2023, 2020, 2019, 2017, 2016</p>
                    <p>▪ Nitro 1 Month + 2 Boosts – Phone verified</p>
                    <p>▪ Nitro 3 Months + 2 Boosts – Phone verified</p>
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 text-sm font-medium">
                    📦 What's Included
                  </h3>

                  <div className="space-y-3">
                    {details.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-2 text-sm text-gray-400"
                      >
                        <span className="text-blue-400">✦</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden rounded-xl border border-blue-400/20 bg-[#0b1935]">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#174a9b55,_transparent_70%)]" />

                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-indigo-500/20" />

                  <div className="relative z-10 text-center">
                    <div className="mb-4 text-7xl text-blue-400 drop-shadow-[0_0_25px_#3b82f6]">
                      ☁
                    </div>

                    <h2 className="text-4xl font-extrabold tracking-wider">
                      DISCORD
                    </h2>

                    <p className="mt-1 text-xl font-bold tracking-widest text-blue-400">
                      ACCOUNTS
                    </p>
                  </div>

                  <span className="absolute right-5 top-4 text-xs text-gray-400">
                    LUSIVE.XYZ
                  </span>

                  <div className="absolute bottom-0 h-[2px] w-full bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
                </div>

                <div className="rounded-xl border border-white/5 bg-[#080e20] p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-300">
                      Select
                    </h3>

                    <span className="text-xs text-gray-500">
                      The Year Of The Account
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {accountTypes.map((account) => (
                      <button
                        key={account}
                        onClick={() => setSelected(account)}
                        className={`
                        rounded-lg border px-3 py-3 text-xs font-medium
                        transition-all duration-200 cursor-pointer
                        ${
                          selected === account
                            ? "border-blue-400 bg-blue-500/80 text-white shadow-[0_0_15px_#3b82f655]"
                            : "border-blue-400/10 bg-[#101a30] text-gray-400 hover:border-blue-400/50 hover:bg-blue-500/20 hover:text-white"
                        }
                        ${account.includes("+") ? "sm:col-span-2" : ""}
                      `}
                      >
                        {account}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/5 bg-[#080e20] p-4">
                    <p className="text-xs text-gray-500">Delivery</p>
                    <p className="mt-1 text-sm font-semibold text-blue-400">
                      Instant Delivery
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/5 bg-[#080e20] p-4">
                    <p className="text-xs text-gray-500">Warranty</p>
                    <p className="mt-1 text-sm font-semibold text-blue-400">
                      24 Hours
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

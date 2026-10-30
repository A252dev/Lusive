"use client"

import image from "@/public/img/characters-support.png"
import Image from "next/image"
import DiscordIcon from "../../icons/DiscordIcon"
import Link from "next/link"
import TelegramIcon from "../../icons/TelegramIcon"
import { useState } from "react"

const faqs = [
  {
    icon: "❓",
    question: "What happens after I purchase?",
    answer:
      "As soon as your payment goes through, your order is delivered instantly. All login info will be sent directly to your email.",
  },
  {
    icon: "💳",
    question: "What payment methods do you support?",
    answer:
      "We accept: • Credit/Debit Cards • PayPal • Bitcoin, LTC • CashApp, Klarna, Bank Transfer (available depending on region)",
  },
  {
    icon: "⚡",
    question: "How fast is delivery?",
    answer:
      "We use a fully automated system. Your product is sent out immediately after purchase.",
  },
  {
    icon: "🤝",
    question: "Need help?",
    answer:
      "Our support team is here to help! Contact us anytime if you have questions about your order.",
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(-1)

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? -1 : index))
  }

  return (
    <section className="w-full max-w-300 mx-auto px-5 sm:px-8 mb-16 lg:mb-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="flex flex-col">
          <div className="text-start mb-2">
            <h5 className="text-[#1EB5FF] text-base sm:text-lg">
              Customer Reviews
            </h5>

            <h4 className="text-white my-2 text-2xl sm:text-3xl font-semibold">
              Got a question?
            </h4>

            <p className="text-[#D4D4D8] text-base sm:text-lg mb-5">
              We've got answers.
            </p>
          </div>

          <Image
            src={image}
            width={374}
            height={256}
            alt="Customer support"
            className="my-4 w-full max-w-[374px] h-auto object-contain"
            sizes="(max-width: 1024px) 100vw, 374px"
          />

          <div className="mt-2">
            <p className="text-white text-lg sm:text-[21px]">
              Our customer support is available 24/7
            </p>

            <p className="text-white text-sm sm:text-[17px] font-medium mt-1">
              Average answer time:{" "}
              <span className="text-[#0085FF]">10 minutes</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-5">
              <Link
                className="border border-[#0085FF] flex items-center justify-center gap-2 text-[#0085ff] text-sm py-3 px-4 rounded-2xl hover:bg-[#0085ff] hover:text-white duration-150"
                href="/discord"
                target="_blank"
              >
                <DiscordIcon />
                Support Server
              </Link>

              <Link
                className="border border-[#0085ff] flex items-center justify-center gap-2 text-[#0085ff] text-sm py-3 px-4 rounded-2xl hover:bg-[#0085ff] hover:text-white duration-150"
                href="/telegram"
                target="_blank"
              >
                <TelegramIcon />
                Telegram Support
              </Link>
            </div>
          </div>
        </div>

        <div className="w-full lg:pt-2">
          <div className="w-full rounded-xl border border-[#1b2540] bg-[#0a112c] px-4 sm:px-6">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index

              return (
                <div
                  key={faq.question}
                  className={`${
                    index !== faqs.length - 1 ? "border-b border-[#1b2540]" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="group flex w-full items-center justify-between gap-3 py-5 text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-2 text-sm sm:text-[17px] font-semibold tracking-[-0.3px] text-[#f4f6ff] transition-colors group-hover:text-[#0085FF] duration-150">
                      <span className="text-lg sm:text-xl leading-none shrink-0">
                        {faq.icon}
                      </span>

                      {faq.question}
                    </span>

                    <svg
                      className={`h-[18px] w-[18px] shrink-0 text-[#00a2ff] transition-transform duration-300 ease-in-out ${
                        isOpen ? "rotate-0" : "rotate-180"
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m7 10 5-5 5 5" />
                    </svg>
                  </button>

                  <div
                    id={`faq-answer-${index}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                    aria-hidden={!isOpen}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-4 pr-2 text-[13px] sm:text-sm leading-6 tracking-[0.05px] text-[#c5d0e8]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

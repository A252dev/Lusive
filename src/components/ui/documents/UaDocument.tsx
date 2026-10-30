import React from "react"

type TextPart = string | { text: string; href: string; external?: boolean }

type ParagraphContent = { type: "paragraph"; text?: string; parts?: TextPart[] }

type ListContent = { type: "list"; items: string[] }

type ContentItem = string | ParagraphContent | ListContent

type AgreementSection = { title: string; content: ContentItem[] }

type DocumentLink = { label: string; href: string; active?: boolean }

const sections: AgreementSection[] = [
  {
    title: "1. General provisions",
    content: [
      {
        type: "paragraph",
        text: '1.1. This User Agreement (the "Agreement") governs the use of the Lusive online store at lusive.xyz (the "Service"), operated by the Lusive administration ("we", "us").',
      },
      {
        type: "paragraph",
        text: "1.2. By using the Service, including browsing the store, placing an order, paying for goods or accessing purchased goods, you confirm that you have read this Agreement and accept it in full.",
      },
      {
        type: "paragraph",
        text: "1.3. If you do not agree with any part of this Agreement, you must stop using the Service.",
      },
    ],
  },
  {
    title: "2. Digital goods and services",
    content: [
      {
        type: "paragraph",
        text: "2.1. The Service sells digital goods and services of a non-material nature, including but not limited to game and platform accounts, subscription service accounts, license keys, gift links, server boosts and related digital services.",
      },
      {
        type: "paragraph",
        parts: [
          "2.2. Goods are delivered automatically once payment is confirmed. Credentials, keys, files or instructions are sent to the email address entered at checkout and are also available in the ",
          { text: "customer dashboard", href: "/dashboard" },
          ".",
        ],
      },
      {
        type: "paragraph",
        parts: [
          "2.3. The description, delivery format and price of every product are shown on its product page and on the ",
          { text: "Pricing", href: "/pricing" },
          " page before payment.",
        ],
      },
      {
        type: "paragraph",
        text: "2.4. You are responsible for checking that a product is compatible with your device, region and intended use before purchase. Incompatibility is not a defect of the product.",
      },
    ],
  },
  {
    title: "3. Third-party platforms",
    content: [
      {
        type: "paragraph",
        text: "3.1. The Service is not affiliated with, endorsed or sponsored by the platforms whose accounts, keys or services it sells (for example Discord, Steam, Epic Games, Rockstar Games, EA, Spotify or Netflix). All trademarks belong to their respective owners.",
      },
      {
        type: "paragraph",
        text: "3.2. These platforms are governed by their own rules. We are not responsible for changes to their rules, features or availability, or for restrictions a platform applies to an account after it was delivered in working condition.",
      },
    ],
  },
  {
    title: "4. Disclaimer of warranties and liability",
    content: [
      {
        type: "paragraph",
        text: '4.1. The Service is provided "as is".',
      },
      {
        type: "paragraph",
        text: "4.2. We do not guarantee:",
      },
      {
        type: "list",
        items: [
          "that the Service will meet your expectations;",
          "that you will achieve any financial, commercial, gaming or other result;",
          "uninterrupted and error-free operation of the Service.",
        ],
      },
      {
        type: "paragraph",
        text: "4.3. We are not liable for:",
      },
      {
        type: "list",
        items: [
          "any direct or indirect losses, including lost profit;",
          "the consequences of how you use purchased goods;",
          "actions or omissions of third parties;",
          "temporary technical failures and access restrictions.",
        ],
      },
      {
        type: "paragraph",
        text: "4.4. All decisions about how to use purchased goods and services are made by you independently and at your own risk.",
      },
    ],
  },
  {
    title: "5. Lawful use",
    content: [
      {
        type: "paragraph",
        text: "5.1. The Service is not intended to encourage, organise or facilitate unlawful activity.",
      },
      {
        type: "paragraph",
        text: "5.2. You agree to use the Service and purchased goods only in accordance with applicable law and the rules of third-party platforms.",
      },
      {
        type: "paragraph",
        text: "5.3. You are solely responsible for the lawfulness of your use of the goods and services of the Service.",
      },
    ],
  },
  {
    title: "6. Intellectual property",
    content: [
      {
        type: "paragraph",
        text: "6.1. The content of the Service (texts, design, logo and images) is protected by intellectual property law.",
      },
      {
        type: "paragraph",
        text: "6.2. You may not copy, distribute, resell or otherwise use the content of the Service without permission from the rights holder.",
      },
      {
        type: "paragraph",
        text: "6.3. Infringement of intellectual property rights may result in restricted access to the Service without compensation.",
      },
    ],
  },
  {
    title: "7. Restriction of access",
    content: [
      {
        type: "paragraph",
        text: "7.1. We may suspend or restrict your access to the Service and to purchased goods in case of:",
      },
      {
        type: "list",
        items: [
          "a breach of this Agreement;",
          "detected abuse;",
          "requirements of the law or of payment providers.",
        ],
      },
      {
        type: "paragraph",
        text: "7.2. Restriction of access does not release you from obligations that arose earlier.",
      },
      {
        type: "paragraph",
        text: "7.3. We may refuse service to users whose actions create increased risk for the Service, payment providers or third parties.",
      },
      {
        type: "paragraph",
        text: "7.4. If you open a chargeback or payment dispute, we may suspend access to the goods and services purchased through the Service.",
      },
    ],
  },
  {
    title: "8. Payments and refunds",
    content: [
      {
        type: "paragraph",
        parts: [
          "8.1. Prices are shown in euros (EUR) on product pages and on the ",
          { text: "Pricing", href: "/pricing" },
          " page and are final at the moment of payment. Payment is made through the Komerza checkout using third-party payment providers.",
        ],
      },
      {
        type: "paragraph",
        text: "8.2. An order is fulfilled once the goods have been delivered to the email address entered at checkout.",
      },
      {
        type: "paragraph",
        parts: [
          "8.3. Because digital goods are non-material, refunds after delivery are not provided, except in the cases described in the ",
          { text: "Refund Policy", href: "/refund-policy" },
          ".",
        ],
      },
      {
        type: "paragraph",
        text: "8.4. You agree not to initiate a chargeback through your bank or payment system without first contacting our support.",
      },
    ],
  },
  {
    title: "9. Privacy",
    content: [
      {
        type: "paragraph",
        parts: [
          "9.1. We collect only the minimum data needed to process orders and operate the Service, as described in the ",
          { text: "Privacy Policy", href: "/privacy-policy" },
          ".",
        ],
      },
      {
        type: "paragraph",
        text: "9.2. We take reasonable measures to protect data but do not guarantee the absolute security of information transmitted over the internet.",
      },
    ],
  },
  {
    title: "10. Changes to the Agreement",
    content: [
      {
        type: "paragraph",
        text: "10.1. We may amend this Agreement.",
      },
      {
        type: "paragraph",
        text: "10.2. The current version of the Agreement is published on this page together with the date of its last update.",
      },
      {
        type: "paragraph",
        text: "10.3. Continued use of the Service means you accept the updated terms.",
      },
    ],
  },
  {
    title: "11. Contact information",
    content: [
      {
        type: "paragraph",
        parts: [
          "11.1. For any questions, contact our support via Telegram ",
          {
            text: "lusive",
            href: "https://youtube.com",
            external: true,
          },
          ". Other ways to reach us are listed on the ",
          { text: "Contacts", href: "/contacts" },
          " page.",
        ],
      },
    ],
  },
]

const documents: DocumentLink[] = [
  { label: "Contacts", href: "/contacts" },
  { label: "Pricing", href: "/pricing" },
  { label: "User Agreement", href: "/user_agreement", active: true },
  { label: "Privacy Policy", href: "/privacy_policy" },
  { label: "Refund Policy", href: "/refund_policy" },
]

function renderParts(parts: TextPart[]): React.ReactNode[] {
  return parts.map((part, index) => {
    if (typeof part === "string") {
      return part
    }

    return (
      <a
        key={index}
        href={part.href}
        target={part.external ? "_blank" : undefined}
        rel={part.external ? "noopener noreferrer" : undefined}
      >
        {part.text}
      </a>
    )
  })
}

function renderContentItem(item: ContentItem, index: number): React.ReactNode {
  if (typeof item === "string") {
    return <p key={index}>{item}</p>
  }

  if (item.type === "list") {
    return (
      <ul
        key={index}
        className="list-disc space-y-2 pl-8 marker:text-[#53617e]"
      >
        {" "}
        {item.items.map((text, itemIndex) => (
          <li key={itemIndex}>{text}</li>
        ))}{" "}
      </ul>
    )
  }

  if (item.parts) {
    return <p key={index}>{renderParts(item.parts)}</p>
  }

  return <p key={index}>{item.text}</p>
}

export default function UaDocument(): React.ReactElement {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-5 text-white">
      {" "}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(13,61,119,0.18),_transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
        linear-gradient(rgba(30,90,150,.12) 1px, transparent 1px),
        linear-gradient(90deg, rgba(30,90,150,.12) 1px, transparent 1px)
      `,
          backgroundSize: "54px 54px",
        }}
      />
      <div className="relative mx-auto w-full max-w-[880px]">
        <article className="rounded-xl border border-white/[0.07] bg-[#0a122d]/95 px-6 py-7 shadow-2xl shadow-black/30 sm:px-8 sm:py-8">
          <div className="space-y-14">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-7 text-lg font-bold tracking-tight text-white sm:text-xl">
                  {section.title}
                </h2>

                <div className="space-y-5 text-[13px] leading-7 text-[#d2d9ec] sm:text-sm sm:leading-7 [&_a]:font-semibold [&_a]:text-white [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-blue-400">
                  {section.content.map(renderContentItem)}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-6 text-[13px] leading-7 text-[#d2d9ec] sm:text-sm">
            By placing an order on the Service, you confirm that you have read
            this Agreement and accept its terms in full.
          </p>

          <div className="mt-5 text-right text-[10px] text-[#aab5d0]">
            Last updated: October 10, 2026
          </div>
        </article>

        <footer className="pb-5 pt-5">
          <p className="mb-2 text-[10px] text-[#8b98b5]">Documents</p>

          <nav
            aria-label="Legal documents"
            className="flex flex-wrap items-center gap-1.5"
          >
            {documents.map((document) => (
              <a
                key={document.label}
                href={document.href}
                aria-current={document.active ? "page" : undefined}
                className={`rounded-full px-3 py-1.5 text-[10px] transition-colors duration-200 ${
                  document.active
                    ? "bg-[#0788ff] font-medium text-white shadow-lg shadow-blue-500/20"
                    : "bg-[#101a30] text-[#9ca8c1] hover:bg-[#192641] hover:text-white"
                }`}
              >
                {document.label}
              </a>
            ))}
          </nav>
        </footer>
      </div>
    </main>
  )
}

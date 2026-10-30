import React from "react"

type TextPart = string | { text: string; href: string; external?: boolean }

type ParagraphContent = { type: "paragraph"; text?: string; parts?: TextPart[] }

type ListContent = { type: "list"; items: string[] }

type ContentItem = string | ParagraphContent | ListContent

type AgreementSection = { title: string; content: ContentItem[] }

type DocumentLink = { label: string; href: string; active?: boolean }
const sections: AgreementSection[] = [
  {
    title: "Payment terms",
    content: [
      {
        type: "paragraph",
        parts: [
          "Goods and services are paid for on the terms shown in the Service before payment. All prices are in euros (EUR) and are listed on product pages and on the ",
          { text: "Pricing", href: "/pricing" },
          " page.",
        ],
      },
      {
        type: "paragraph",
        text: "Because digital goods and services are non-material, refunds after delivery are not provided, except in the cases explicitly listed in this Refund Policy.",
      },
    ],
  },
  {
    title: "When a refund is possible",
    content: [
      {
        type: "paragraph",
        text: "A refund is possible only if:",
      },
      {
        type: "list",
        items: [
          "the service was not provided because of a technical fault on our side;",
          "the goods were not actually delivered within 48 hours of payment;",
          "the goods were defective at delivery through our fault.",
        ],
      },
      {
        type: "paragraph",
        text: "Where possible, we may resolve a problem by replacing the goods instead of refunding them.",
      },
      {
        type: "paragraph",
        text: "Refunds and replacements are not provided if you changed your mind, did not like the goods, the goods are incompatible with your device or region, or for any other reason not caused by us.",
      },
    ],
  },
  {
    title: "How refunds are made",
    content: [
      {
        type: "paragraph",
        text: "Refunds are sent to the payment details used for the purchase.",
      },
      {
        type: "paragraph",
        text: "We review the request and issue the refund within 72 hours of you contacting support.",
      },
      {
        type: "paragraph",
        text: "A refund request must be submitted within 72 hours after the delivery deadline set above.",
      },
    ],
  },
  {
    title: "Contacting support",
    content: [
      {
        type: "paragraph",
        parts: [
          "To request a refund, contact our support via Telegram ",
          {
            text: "lusiv",
            href: "https://youtube.com",
            external: true,
          },
          " and describe the situation: the email address used at checkout, the order ID, the date, amount and method of payment, what went wrong and, if possible, screenshots or other supporting evidence. We may ask for additional information to verify the request.",
        ],
      },
      {
        type: "paragraph",
        text: "You agree not to initiate a chargeback through your bank or payment system without first contacting our support.",
      },
    ],
  },
]

const documents: DocumentLink[] = [
  { label: "Contacts", href: "/contacts" },
  { label: "Pricing", href: "/pricing" },
  { label: "User Agreement", href: "/user_agreement" },
  { label: "Privacy Policy", href: "/privacy_policy" },
  { label: "Refund Policy", href: "/refund_policy", active: true },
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

export default function RpDocument(): React.ReactElement {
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

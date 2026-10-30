import React from "react"

type TextPart = string | { text: string; href: string; external?: boolean }

type ParagraphContent = { type: "paragraph"; text?: string; parts?: TextPart[] }

type ListContent = { type: "list"; items: string[] }

type ContentItem = string | ParagraphContent | ListContent

type AgreementSection = { title: string; content: ContentItem[] }

type DocumentLink = { label: string; href: string; active?: boolean }

const sections: AgreementSection[] = [
  {
    title: "Main contact channel",
    content: [
      {
        type: "paragraph",
        parts: [
          "Contact our support via Telegram ",
          {
            text: "lusiv",
            href: "https://youtube.com",
            external: true,
          },
          ". This is our main channel for questions before purchase, payment checks, order delivery status and disputes.",
        ],
      },
      {
        type: "paragraph",
        text: "You can also open a ticket in our Discord server.",
      },
      {
        type: "paragraph",
        parts: [
          "Delivered orders are also available in the ",
          { text: "customer dashboard", href: "/dashboard" },
          ".",
        ],
      },
    ],
  },
  {
    title: "What you can contact us about",
    content: [
      {
        type: "paragraph",
        text: "Support handles questions about the website and checkout, the customer dashboard, payments and payment confirmation, order delivery, access to purchased goods, problems with goods and errors when using the Service.",
      },
      {
        type: "paragraph",
        parts: [
          "Support also handles refund requests under the ",
          { text: "Refund Policy", href: "/refund_policy" },
          ", goods not delivered on time or defective through our fault, and questions about the ",
          { text: "User Agreement", href: "/user_agreement" },
          " and ",
          { text: "Privacy Policy", href: "/privacy_policy" },
          ".",
        ],
      },
    ],
  },
  {
    title: "How requests are handled",
    content: [
      {
        type: "paragraph",
        text: "In your first message, briefly describe the problem and include as many useful details as possible: the email address used at checkout, the order ID, the date and amount of payment, the payment method, a description of the error, and screenshots or other supporting evidence if you have them.",
      },
      {
        type: "paragraph",
        text: "The more precise the request, the faster we can check the order status, delivery and the circumstances of a dispute. Support may ask for additional information to verify a request.",
      },
    ],
  },
]

const documents: DocumentLink[] = [
  { label: "Contacts", href: "/contacts", active: true },
  { label: "Pricing", href: "/pricing" },
  { label: "User Agreement", href: "/user_agreement" },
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

export default function ContactsDocument(): React.ReactElement {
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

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
        text: '1.1. This Privacy Policy (the "Policy") explains how the Lusive online store at lusive.xyz (the "Service") collects, uses and protects information you provide when using the Service.',
      },
      {
        type: "paragraph",
        text: "1.2. By using the Service, you agree to this Policy. If you do not agree with it, you must stop using the Service.",
      },
    ],
  },
  {
    title: "2. Information we collect",
    content: [
      {
        type: "paragraph",
        text: "2.1. The Service may collect the following data:",
      },
      {
        type: "list",
        items: [
          "Order data: the email address you enter at checkout, the goods purchased, and the order amount, date and status.",
          "Payment data: payments are processed by the Komerza checkout and its payment providers. We do not receive or store your full card number or other payment credentials, only the payment method and payment status.",
          "Technical data: IP address and information about your browser, device and operating system, recorded in server and checkout logs.",
          "Support data: your Telegram or Discord username and the content of your messages when you contact support.",
        ],
      },
      {
        type: "paragraph",
        text: "2.2. The site stores your cart and display settings in your browser's local storage and remembers dismissed banners for the current session. This data stays on your device. We do not use advertising or analytics cookies.",
      },
      {
        type: "paragraph",
        text: "2.3. The Service does not ask for passport details, identity documents, photos or any other personal information beyond the minimum needed to deliver your order.",
      },
    ],
  },
  {
    title: "3. How we use information",
    content: [
      {
        type: "paragraph",
        text: "3.1. We use the information only to:",
      },
      {
        type: "list",
        items: [
          "process and deliver orders;",
          "contact you about your order and provide support;",
          "prevent fraud and abuse and handle refund requests and payment disputes;",
          "keep the Service running and improve it.",
        ],
      },
    ],
  },
  {
    title: "4. Sharing information with third parties",
    content: [
      {
        type: "paragraph",
        text: "4.1. We do not sell your data. We share it only with:",
      },
      {
        type: "list",
        items: [
          "Komerza, which provides the checkout, order processing and delivery, and the payment providers it works with;",
          "content delivery networks that serve the site's fonts and scripts (jsDelivr, unpkg and Bunny Fonts), which receive your IP address when the page loads;",
          "public authorities, where required by law.",
        ],
      },
      {
        type: "paragraph",
        text: "4.2. In other cases, data is shared only when needed to fulfil our obligations to you or with your consent.",
      },
    ],
  },
  {
    title: "5. Storage and protection of data",
    content: [
      {
        type: "paragraph",
        text: "5.1. Data is kept only as long as needed for the purposes above, including handling refunds and payment disputes and meeting legal obligations.",
      },
      {
        type: "paragraph",
        text: "5.2. We take reasonable measures to protect data but do not guarantee the absolute security of information transmitted over the internet.",
      },
    ],
  },
  {
    title: "6. Your rights",
    content: [
      {
        type: "paragraph",
        parts: [
          "6.1. You can ask us to provide, correct or delete your data by contacting support via Telegram ",
          {
            text: "lusivexyz",
            href: "https://t.me/lusivexyz",
            external: true,
          },
          ". We may keep data that we are required to keep by law or that is needed for an open dispute.",
        ],
      },
    ],
  },
  {
    title: "7. Limitation of liability",
    content: [
      {
        type: "paragraph",
        text: "7.1. You understand and agree that transmitting information over the internet always carries risks.",
      },
      {
        type: "paragraph",
        text: "7.2. We are not responsible for loss, theft or disclosure of data caused by third parties or by you, for example by sharing delivered credentials.",
      },
    ],
  },
  {
    title: "8. Changes to the Policy",
    content: [
      {
        type: "paragraph",
        text: "8.1. We may change this Policy without prior notice.",
      },
      {
        type: "paragraph",
        text: "8.2. The current version is published on this page together with the date of its last update.",
      },
      {
        type: "paragraph",
        text: "8.3. Continued use of the Service after changes means you accept the updated Policy.",
      },
    ],
  },
  {
    title: "9. Contacts",
    content: [
      {
        type: "paragraph",
        parts: [
          "9.1. For questions about this Policy, contact our support via Telegram ",
          {
            text: "lusiv",
            href: "https://youtube.com",
            external: true,
          },
          ".",
        ],
      },
    ],
  },
]

const documents: DocumentLink[] = [
  { label: "Contacts", href: "/contacts" },
  { label: "Pricing", href: "/pricing" },
  { label: "User Agreement", href: "/user_agreement" },
  { label: "Privacy Policy", href: "/privacy_policy", active: true },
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

export default function PpDocument(): React.ReactElement {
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

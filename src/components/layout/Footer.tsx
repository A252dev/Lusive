import Image from "next/image"
import Link from "next/link"
import logo from "@/public/img/logo.webp"

export default function Footer() {
  return (
    <footer className="bg-[#060A1B]">
      <div className="mx-auto max-w-300 px-5 sm:px-8 py-10 lg:py-12">
        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-16">
          <section className="flex flex-col">
            <div className="flex items-center">
              <Image src={logo} alt="Logo" width={54} height={36} />

              <Link href="/" className="text-white font-conthrax text-3xl mx-4">
                LUSIVE
              </Link>
            </div>

            <p className="text-[#A1A1AA] text-[13px] mt-5">
              &copy; 2026 Lusive. All rights reserved.
            </p>

            <p className="text-[#A1A1AA] text-[11px] opacity-50 mt-2">
              Powered by{" "}
              <Link
                className="underline hover:text-white duration-150"
                href="https://github.com/a252dev"
                target="_blank"
              >
                A252dev
              </Link>
            </p>
          </section>

          <section className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
            <div className="flex flex-col">
              <h5 className="text-white font-semibold mb-2">Navigation</h5>

              <Link href="/" className="footer-link">
                Home
              </Link>
              <Link href="/" className="footer-link">
                Products
              </Link>
              <Link href="/" className="footer-link">
                Pricing
              </Link>
              <Link href="/" className="footer-link">
                Contacts
              </Link>
            </div>

            <div className="flex flex-col">
              <h5 className="text-white font-semibold mb-2">Documents</h5>

              <Link href="/user_agreement" className="footer-link">
                User Agreement
              </Link>
              <Link href="/privacy_policy" className="footer-link">
                Privacy Policy
              </Link>
              <Link href="/refund_policy" className="footer-link">
                Refund Policy
              </Link>
            </div>

            <div className="flex flex-col">
              <h5 className="text-white font-semibold mb-2">Socials</h5>

              <Link href="/discord" className="footer-link">
                Discord
              </Link>
              <Link href="/telegram" className="footer-link">
                Telegram
              </Link>
            </div>
          </section>
        </div>
      </div>
    </footer>
  )
}

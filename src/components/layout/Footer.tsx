import Image from "next/image"
import Link from "next/link"
import logo from "@/public/img/logo.webp"

export default async function Footer() {
  return (
    <>
      <footer className="bg-[#060A1B]">
        <div className="flex mx-auto max-w-[60%] py-8 justify-between">
          <section className="flex flex-col">
            <div className="flex items-center">
              <Image src={logo} alt="Logo" width={54} height={36} />
              <Link href="/" className="text-white font-conthrax text-3xl mx-4">
                LUSIVE
              </Link>
            </div>
            <p className="text-[#A1A1AA] text-[13px] my-5">
              &copy; 2026 Lusive. All rights reserved.
            </p>
            <p className="text-[#A1A1AA] text-[11px] opacity-50">
              Powered by{" "}
              <Link
                className="underline"
                href="https://github.com/a252dev"
                target="_blank"
              >
                A252dev
              </Link>
            </p>
          </section>

          <section className="flex">
            <div className="flex flex-col mx-5">
              <h5 className="text-1xl text-white font-semibold mb-1">
                Navigation
              </h5>
              <Link
                href="/"
                className="text-[14px] text-[#fffc] hover:text-white duration-150 my-1"
              >
                Home
              </Link>
              <Link
                href="/"
                className="text-[14px] text-[#fffc] hover:text-white duration-150 my-1"
              >
                Products
              </Link>
              <Link
                href="/"
                className="text-[14px] text-[#fffc] hover:text-white duration-150 my-1"
              >
                Pricing
              </Link>
              <Link
                href="/"
                className="text-[14px] text-[#fffc] hover:text-white duration-150 my-1"
              >
                Contacts
              </Link>
            </div>

            <div className="flex flex-col mx-15">
              <h5 className="text-1xl text-white font-semibold mb-1">
                Documents
              </h5>
              <Link
                href="/user_agreement"
                className="text-[14px] text-[#fffc] hover:text-white duration-150 my-1"
              >
                User Agreement
              </Link>
              <Link
                href="/privacy_policy"
                className="text-[14px] text-[#fffc] hover:text-white duration-150 my-1"
              >
                Privacy Policy
              </Link>
              <Link
                href="/refund_policy"
                className="text-[14px] text-[#fffc] hover:text-white duration-150 my-1"
              >
                Refund Policy
              </Link>
            </div>

            <div className="flex flex-col mx-5">
              <h5 className="text-1xl text-white font-semibold mb-1">
                Socials
              </h5>
              <Link
                href="/discord"
                className="text-[14px] text-[#fffc] hover:text-white duration-150 my-1"
              >
                Discord
              </Link>
              <Link
                href="/telegram"
                className="text-[14px] text-[#fffc] hover:text-white duration-150 my-1"
              >
                Telegram
              </Link>
            </div>
          </section>
        </div>
      </footer>
    </>
  )
}

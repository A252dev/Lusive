import Image from "next/image"
import Link from "next/link"
import logo from "@/public/img/logo.webp"

export default async function Footer() {
  return (
    <>
      <footer className="flex mx-auto max-w-[60%] py-8 bg-black justify-between">
        <div className="flex flex-col">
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
            Powered by <span className="underline">A252dev</span>
          </p>
        </div>
      </footer>
    </>
  )
}

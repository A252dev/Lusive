import Image from "next/image"
import logo from "@/public/img/logo.webp"
import Link from "next/link"
import cart from "@/public/img/cart.svg"
import dashboard from "@/public/img/dashboard.svg"
import DashboardIcon from "../icons/DashboardIcon"
import CartIcon from "../icons/CartIcon"

export default async function Header() {
  return (
    <>
      <header className="flex mx-auto max-w-[60%] py-8 bg-black justify-between">
        <div className="flex items-center">
          <Image src={logo} alt="Logo" width={54} height={36} />
          <Link href="/" className="text-white font-conthrax text-4xl mx-4">
            LUSIVE
          </Link>
        </div>

        <div className="flex items-center">
          <Link href="/" className="text-[#fffc] font-afacad text-[22px] mx-10">
            Home
          </Link>
          <Link
            href="/"
            className="text-[#fffc] font-afacad text-[22px] mx-10 hover:text-[#0085ff] duration-150"
          >
            Products
          </Link>
          <Link
            href="/"
            className="text-[#fffc] font-afacad text-[22px] mx-10 hover:text-[#0085ff] duration-150"
          >
            Pricing
          </Link>
          <Link
            href="/"
            className="text-[#fffc] font-afacad text-[22px] mx-10 hover:text-[#0085ff] duration-150"
          >
            Reviews
          </Link>
        </div>

        <div className="flex">
          <Link
            href="/cart"
            className="text-[#0085ff] flex items-center text-[14px] py-2 px-4 border border-[#0085ff] rounded-2xl mx-3 hover:text-white duration-150 hover:bg-[#0085ff]
            group"
          >
            <CartIcon className="group-hover:text-white" />
            Cart
          </Link>
          <Link
            className="bg-[#0085ff] flex items-center text-white text-[14px] py-2 px-4 rounded-2xl mx-3 hover:bg-[#0865c5] duration-150"
            href="/dashboard"
          >
            <DashboardIcon />
            Dashboard
          </Link>
        </div>
      </header>
    </>
  )
}

import Image from "next/image"
import logo from "@/public/img/logo.webp"
import Link from "next/link"
import cart from "@/public/img/cart.svg"
import dashboard from "@/public/img/dashboard.svg"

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
          <Link href="/" className="text-[#fffc] font-afacad text-1xl mx-10">
            Home
          </Link>
          <Link
            href="/"
            className="text-[#fffc] font-afacad text-1xl mx-10 hover:text-[#0085ff] duration-150"
          >
            Products
          </Link>
          <Link
            href="/"
            className="text-[#fffc] font-afacad text-1xl mx-10 hover:text-[#0085ff] duration-150"
          >
            Pricing
          </Link>
          <Link
            href="/"
            className="text-[#fffc] font-afacad text-1xl mx-10 hover:text-[#0085ff] duration-150"
          >
            Reviews
          </Link>
        </div>

        <div className="border-amber-500 border-2 flex">
          <Link href="/cart" className="text-white flex">
            <Image src={cart} alt="Cart" />
            Cart
          </Link>
          <Link
            className="bg-[#0085ff] flex items-center text-white text-[14px] py-2 px-4 rounded-2xl" // #0865c5
            href="/dashboard"
          >
            <Image
              src={dashboard}
              alt="Dashboard"
              className="fill-white pr-1"
            ></Image>
            Dashboard
          </Link>
        </div>
      </header>
    </>
  )
}

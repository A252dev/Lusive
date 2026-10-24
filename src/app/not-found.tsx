import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#070D22] text-white">
      <h1 className="text-8xl font-bold">404</h1>

      <p className="mt-4 text-xl">This page could not be found.</p>

      <Link
        href="/"
        className="mt-6 bg-[#0085ff] flex items-center text-white text-[14px] py-2 px-4 rounded-lg ml-3 hover:bg-[#0865c5] duration-150"
      >
        Back to Home
      </Link>
    </div>
  )
}

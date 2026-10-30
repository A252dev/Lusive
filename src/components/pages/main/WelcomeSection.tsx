import Link from "next/link"
import Image from "next/image"

import MoreIcon from "../../icons/MoreIcon"
import DiscordIcon from "../../icons/DiscordIcon"
import welcomeImage from "@/public/img/characters-hero.webp"

import TypingText from "../../ui/TypingText"
import QualityIcon from "../../icons/QualityIcon"
import DeliveryIcon from "../../icons/DeliveryIcon"
import SupportIcon from "../../icons/SupportIcon"
import Hero from "../../ui/Hero"

export default function WelcomeSection() {
  return (
    <>
      <Hero />

      <div className="flex flex-col w-full max-w-300 mx-auto px-5 sm:px-8">
        <section className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-6 py-10 lg:py-16">
          <div className="flex flex-col w-full lg:w-1/2">
            <h4 className="text-white text-4xl sm:text-5xl lg:text-5xl xl:text-6xl leading-tight font-[550]">
              Looking for <br />
              <span className="text-[#0085FF]">
                <TypingText />
              </span>
              <br />
              We've got you covered.
            </h4>

            <p className="text-[#D4D4D8] text-base sm:text-lg my-5">
              Lusive is the <span className="text-white">number one</span>{" "}
              destination for quality accounts, spoofers, cheats & more.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-0">
              <Link
                className="bg-[#0085ff80] border border-[#0085ff] flex items-center justify-center gap-2 text-white text-sm py-3 px-5 rounded-2xl hover:bg-[#0865c5] duration-150"
                href="/dashboard"
                target="_blank"
              >
                <DiscordIcon />
                Join our Discord
              </Link>

              <Link
                className="bg-[#0085ff] flex items-center justify-center gap-2 text-white text-sm py-3 px-5 rounded-2xl sm:mx-5 hover:bg-[#0865c5] duration-150"
                href="/dashboard"
              >
                <MoreIcon />
                Check our Products
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <Image
              src={welcomeImage}
              alt="WelcomeImage"
              priority
              className="w-full max-w-125 h-auto object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-8 py-10 lg:py-12">
          <div className="flex flex-col">
            <div className="bg-[#0085ff] p-3 rounded-4xl self-start">
              <QualityIcon />
            </div>

            <h5 className="text-white my-4 text-lg">Guaranteed Quality</h5>

            <p className="text-[#D4D4D8] text-sm leading-relaxed">
              Every product is hand-checked and verified before delivery. You
              always receive exactly what you paid for.
            </p>
          </div>

          <div className="flex flex-col">
            <div className="bg-[#0085ff] p-3 rounded-4xl self-start">
              <DeliveryIcon />
            </div>

            <h5 className="text-white my-4 text-lg">Instant Delivery</h5>

            <p className="text-[#D4D4D8] text-sm leading-relaxed">
              Automation on our system ensures you get your account or software
              within seconds after purchase.
            </p>
          </div>

          <div className="flex flex-col">
            <div className="bg-[#0085ff] p-3 rounded-4xl self-start">
              <SupportIcon />
            </div>

            <h5 className="text-white my-4 text-lg">Live Support</h5>

            <p className="text-[#D4D4D8] text-sm leading-relaxed">
              Our support team is available around the clock to help with any
              issue, any time.
            </p>
          </div>
        </section>
      </div>
    </>
  )
}

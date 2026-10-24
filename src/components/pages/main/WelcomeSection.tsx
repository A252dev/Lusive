import Link from "next/link"
import MoreIcon from "../../icons/MoreIcon"
import DiscordIcon from "../../icons/DiscordIcon"
import welcomeImage from "@/public/img/characters-hero.webp"
import Image from "next/image"
import TypingText from "../../ui/TypingText"

export default async function WelcomeSection() {
  return (
    <>
      <section className="flex justify-between w-full">
        <div className="flex flex-col">
          <h4 className="text-white text-5xl leading-16 font-[550]">
            Looking for <br />
            <span className="text-[#0085FF]">
              <TypingText />
            </span>{" "}
            <br />
            We've got you covered.
          </h4>
          <p className="text-[#D4D4D8] text-[18px] my-4">
            Lusive is the <span className="text-white">number one</span>{" "}
            destination <br /> for quality accounts, spoofers, cheats & more.
          </p>

          <div className="flex">
            <Link
              className="bg-[#0085ff80] border border-[#0085ff] flex items-center text-white text-[14px] py-2 px-4 rounded-2xl hover:bg-[#0865c5] duration-150"
              href="/dashboard"
            >
              <DiscordIcon />
              Join our Discord
            </Link>
            <Link
              className="bg-[#0085ff] flex items-center text-white text-[14px] py-2 px-4 rounded-2xl mx-5 hover:bg-[#0865c5] duration-150"
              href="/dashboard"
            >
              <MoreIcon />
              Check our Products
            </Link>
          </div>
        </div>

        <Image src={welcomeImage} alt="WelcomeImage" width={500} />
      </section>
    </>
  )
}

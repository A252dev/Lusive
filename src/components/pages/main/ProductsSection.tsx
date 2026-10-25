import AccountIcon from "../../icons/main/products/AccountIcon"
import AiIcon from "../../icons/main/products/AiIcon"
import BoostingIcon from "../../icons/main/products/BoostingIcon "
import Cs2Icon from "../../icons/main/products/Cs2Icon"
import EmailIcon from "../../icons/main/products/EmailIcon"
import FivemIcon from "../../icons/main/products/FivemIcon "
import FortniteIcon from "../../icons/main/products/FortniteIcon"
import GameIcon from "../../icons/main/products/GameIcon"
import GeneratorIcon from "../../icons/main/products/GeneratorIcon"
import MethodIcon from "../../icons/main/products/MethodIcon"
import MinecraftIcon from "../../icons/main/products/MinecraftIcon"
import Rainbow6sIcon from "../../icons/main/products/Rainbow6sIcon"
import RobloxIcon from "../../icons/main/products/RobloxIcon"
import RustIcon from "../../icons/main/products/RustIcon"
import SocialIcon from "../../icons/main/products/SocialIcon"
import SpooferIcon from "../../icons/main/products/SpooferIcon"
import SupercellIcon from "../../icons/main/products/SupercellIcon"
import ValorantIcon from "../../icons/main/products/ValorantIcon "
import VpnIcon from "../../icons/main/products/VpnIcon "

export default async function ProductsSection() {
  let categories: {
    id: number
    title: string
    color: string
    icon: React.ReactNode
  }[] = [
    {
      id: 0,
      title: "Accounts",
      color: "#0085ff",
      icon: <AccountIcon className="group-hover:text-[#0085ff] duration-150" />,
    },
    {
      id: 1,
      title: "Social",
      color: "#8134af",
      icon: <SocialIcon className="group-hover:text-[#8134af] duration-150" />,
    },
    {
      id: 2,
      title: "Games",
      color: "#ff0000",
      icon: <GameIcon className="group-hover:text-[#ff0000] duration-150" />,
    },
    {
      id: 3,
      title: "Generators",
      color: "#16a085",
      icon: (
        <GeneratorIcon className="group-hover:text-[#16a085] duration-150" />
      ),
    },
    {
      id: 4,
      title: "Methods",
      color: "#448aff",
      icon: <MethodIcon className="group-hover:text-[#448aff] duration-150" />,
    },
    {
      id: 5,
      title: "Spoofers",
      color: "#0865c5",
      icon: <SpooferIcon className="group-hover:text-[#0865c5] duration-150" />,
    },
    {
      id: 6,
      title: "VPN",
      color: "#6bb640",
      icon: <VpnIcon className="group-hover:text-[#6bb640] duration-150" />,
    },
    {
      id: 7,
      title: "Boosting",
      color: "#ff4da5",
      icon: (
        <BoostingIcon className="group-hover:text-[#ff4da5] duration-150" />
      ),
    },
    {
      id: 8,
      title: "FiveM",
      color: "#ff6f00",
      icon: <FivemIcon className="group-hover:text-[#ff6f00] duration-150" />,
    },
    {
      id: 9,
      title: "Counter Strike 2",
      color: "#f3a717",
      icon: <Cs2Icon className="group-hover:text-[#f3a717] duration-150" />,
    },
    {
      id: 10,
      title: "Valorant",
      color: "#ff4655",
      icon: (
        <ValorantIcon className="group-hover:text-[#ff4655] duration-150" />
      ),
    },
    {
      id: 11,
      title: "Rainbow Six Siege",
      color: "#ecd320",
      icon: (
        <Rainbow6sIcon className="group-hover:text-[#ecd320] duration-150" />
      ),
    },
    {
      id: 12,
      title: "Fortnite",
      color: "#4baee0",
      icon: (
        <FortniteIcon className="group-hover:text-[#4baee0] duration-150" />
      ),
    },
    {
      id: 13,
      title: "Minecraft",
      color: "#34aa2f",
      icon: (
        <MinecraftIcon className="group-hover:text-[#34aa2f] duration-150" />
      ),
    },

    {
      id: 14,
      title: "Roblox (Robux's)",
      color: "#3156ff",
      icon: <RobloxIcon className="group-hover:text-[#3156ff] duration-150" />,
    },
    {
      id: 15,
      title: "Rust",
      color: "#cb4333",
      icon: <RustIcon className="group-hover:text-[#cb4333] duration-150" />,
    },
    {
      id: 16,
      title: "Supercell",
      color: "#78e7aa",
      icon: (
        <SupercellIcon className="group-hover:text-[#78e7aa] duration-150" />
      ),
    },
    {
      id: 17,
      title: "Emails",
      color: "#a29bfe",
      icon: <EmailIcon className="group-hover:text-[#a29bfe] duration-150" />,
    },
    {
      id: 18,
      title: "AI's",
      color: "#10a37f",
      icon: <AiIcon className="group-hover:text-[#10a37f] duration-150" />,
    },
  ]

  return (
    <>
      <section className="flex flex-col my-25 max-w-[60%] mx-auto">
        <div className="text-center mb-2">
          <h5 className="text-[#1EB5FF] text-[18px]">Featured Categories</h5>
          <h4 className="text-white my-2 text-3xl font-semibold">
            Explore our products
          </h4>
          <p className="text-[#D4D4D8] text-[18px] mb-5">
            Pick a category to refine your search and find the perfect item.
          </p>
        </div>

        <div className="flex gap-6 flex-wrap justify-center">
          {categories.map((category) => (
            <div
              key={category.id}
              style={
                {
                  "--category-color": category.color,
                } as React.CSSProperties
              }
              className={`flex bg-[#09102c] flex-col justify-center group border border-[#151c36] hover:border-[var(--category-color)] items-center w-[256] h-[150] rounded-2xl cursor-pointer`}
            >
              {category.icon}
              <h5 className="text-2xl text-white font-[550] mt-4">
                {category.title}
              </h5>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

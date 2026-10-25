import AccountIcon from "../../icons/main/products/AccountIcon"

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
      icon: <AccountIcon className="group-hover:text-[#8134af] duration-150" />,
    },
    {
      id: 2,
      title: "Games",
      color: "#ff0000",
      icon: <AccountIcon className="group-hover:text-[#ff0000] duration-150" />,
    },
    {
      id: 3,
      title: "Generators",
      color: "#16a085",
      icon: <AccountIcon className="group-hover:text-[#16a085] duration-150" />,
    },
    {
      id: 4,
      title: "Methods",
      color: "#448aff",
      icon: <AccountIcon className="group-hover:text-[#448aff] duration-150" />,
    },
    {
      id: 5,
      title: "Spoofers",
      color: "#0865c5",
      icon: <AccountIcon className="group-hover:text-[#0865c5] duration-150" />,
    },
    {
      id: 6,
      title: "VPN",
      color: "#6bb640",
      icon: <AccountIcon className="group-hover:text-[#6bb640] duration-150" />,
    },
    {
      id: 7,
      title: "Boosting",
      color: "#ff4da5",
      icon: <AccountIcon className="group-hover:text-[#ff4da5] duration-150" />,
    },
    {
      id: 8,
      title: "FiveM",
      color: "#ff6f00",
      icon: <AccountIcon className="group-hover:text-[#ff6f00] duration-150" />,
    },
    {
      id: 9,
      title: "Counter Strike 2",
      color: "#f3a717",
      icon: <AccountIcon className="group-hover:text-[#f3a717] duration-150" />,
    },
    {
      id: 10,
      title: "Valorant",
      color: "#ff4655",
      icon: <AccountIcon className="group-hover:text-[#ff4655] duration-150" />,
    },
    {
      id: 11,
      title: "Rainbow Six Siege",
      color: "#ecd320",
      icon: <AccountIcon className="group-hover:text-[#ecd320] duration-150" />,
    },
    {
      id: 12,
      title: "Fortnite",
      color: "#4baee0",
      icon: <AccountIcon className="group-hover:text-[#4baee0] duration-150" />,
    },
    {
      id: 13,
      title: "Minecraft",
      color: "#34aa2f",
      icon: <AccountIcon className="group-hover:text-[#34aa2f] duration-150" />,
    },

    {
      id: 14,
      title: "Roblox (Robux's)",
      color: "#3156ff",
      icon: <AccountIcon className="group-hover:text-[#3156ff] duration-150" />,
    },
    {
      id: 15,
      title: "Rust",
      color: "#cb4333",
      icon: <AccountIcon className="group-hover:text-[#cb4333] duration-150" />,
    },
    {
      id: 16,
      title: "Supercell",
      color: "#78e7aa",
      icon: <AccountIcon className="group-hover:text-[#78e7aa] duration-150" />,
    },
    {
      id: 17,
      title: "Emails",
      color: "#a29bfe",
      icon: <AccountIcon className="group-hover:text-[#a29bfe] duration-150" />,
    },
    {
      id: 18,
      title: "AI's",
      color: "#10a37f",
      icon: <AccountIcon className="group-hover:text-[#10a37f] duration-150" />,
    },
  ]

  return (
    <>
      <section className="flex flex-col my-25">
        <div className="text-center mb-2">
          <h5 className="text-[#1EB5FF] text-[18px]">Featured Categories</h5>
          <h4 className="text-white my-2 text-3xl font-semibold">
            Explore our products
          </h4>
          <p className="text-[#D4D4D8] text-[18px]">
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

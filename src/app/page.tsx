import ProductsSection from "../components/pages/main/ProductsSection"
import WelcomeSection from "../components/pages/main/WelcomeSection"

export default function Home() {
  return (
    <div className="flex mx-auto max-w-[60%] py-8 justify-center flex-col">
      <WelcomeSection />
      <ProductsSection />
    </div>
  )
}

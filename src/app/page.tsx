import InfoSection from "../components/pages/main/InfoSection"
import ProductsSection from "../components/pages/main/ProductsSection"
import WelcomeSection from "../components/pages/main/WelcomeSection"

export default function Home() {
  return (
    <div className="flex py-8 justify-center flex-col">
      <WelcomeSection />
      <ProductsSection />
      <InfoSection />
    </div>
  )
}

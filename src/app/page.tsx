import FaqSection from "../components/pages/main/FaqSection"
import InfoSection from "../components/pages/main/InfoSection"
import ProductsSection from "../components/pages/main/ProductsSection"
import ReviewSection from "../components/pages/main/ReviewSection"
import WelcomeSection from "../components/pages/main/WelcomeSection"

export default function Home() {
  return (
    <div className="flex py-8 justify-center flex-col">
      <WelcomeSection />
      <ProductsSection />
      <InfoSection />
      <ReviewSection />
      <FaqSection />
    </div>
  )
}

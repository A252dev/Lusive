import CategoryTitle from "@/src/components/ui/CategoryTitle"
import PpDocument from "@/src/components/ui/documents/PpDocument"
import ProductsImage from "@/src/components/ui/ProductsImage"

export default async function PrivacyPolicy() {
  return (
    <>
      <div className="flex py-8 justify-center flex-col">
        <ProductsImage />
        <CategoryTitle
          title="Legal"
          subtitle="Privacy Policy"
          description="What data we collect, why, and how we protect it."
        />

        <PpDocument />
      </div>
    </>
  )
}

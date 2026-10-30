import CategoryTitle from "@/src/components/ui/CategoryTitle"
import RpDocument from "@/src/components/ui/documents/RpDocument"
import ProductsImage from "@/src/components/ui/ProductsImage"

export default async function RefundPolicy() {
  return (
    <>
      <div className="flex py-8 justify-center flex-col">
        <ProductsImage />
        <CategoryTitle
          title="Legal"
          subtitle="Refund Policy"
          description="When a refund is possible and how to request one."
        />

        <RpDocument />
      </div>
    </>
  )
}

import CategoryTitle from "@/src/components/ui/CategoryTitle"
import UaDocument from "@/src/components/ui/documents/UaDocument"
import ProductsImage from "@/src/components/ui/ProductsImage"

export default async function UserAgreement() {
  return (
    <>
      <div className="flex py-8 justify-center flex-col">
        <ProductsImage />
        <CategoryTitle
          title="Legal"
          subtitle="User Agreement"
          description="Please read these terms carefully before using the store."
        />

        <UaDocument />
      </div>
    </>
  )
}

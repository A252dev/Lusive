import ProductSection from "@/src/components/pages/product/ProductSection"
import ProductsImage from "@/src/components/ui/ProductsImage"

export default async function Product() {
  return (
    <>
      <div className="flex py-8 justify-center flex-col">
        <ProductsImage />
        {/* <CategoryTitle
          title="Our Best Selection"
          subtitle="Browse Products"
          description="Explore our vast collection of products across various categories."
        /> */}

        <ProductSection />
      </div>
    </>
  )
}

import ProductList from "@/src/components/pages/products/ProductList"
import CategoryTitle from "@/src/components/ui/CategoryTitle"
import ProductsImage from "@/src/components/ui/ProductsImage"

export default async function Products() {
  return (
    <>
      <div className="flex py-8 justify-center flex-col">
        <ProductsImage />
        <CategoryTitle
          title="Our Best Selection"
          subtitle="Browse Products"
          description="Explore our vast collection of products across various categories."
        />

        <ProductList />
      </div>
    </>
  )
}

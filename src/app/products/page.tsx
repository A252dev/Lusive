import ProductList from "@/src/components/pages/products/ProductList"
import CategoryTitle from "@/src/components/ui/CategoryTitle"
import ProductsVideo from "@/src/components/ui/ProductsVideo"

export default async function Products() {
  return (
    <>
      <div className="flex py-8 justify-center flex-col">
        <ProductsVideo />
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

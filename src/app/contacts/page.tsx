import CategoryTitle from "@/src/components/ui/CategoryTitle"
import ContactsDocument from "@/src/components/ui/documents/ContactsDocument"
import ProductsImage from "@/src/components/ui/ProductsImage"

export default async function Contacts() {
  return (
    <>
      <div className="flex py-8 justify-center flex-col">
        <ProductsImage />
        <CategoryTitle
          title="Legal"
          subtitle="Contacts"
          description="How to reach our support team."
        />

        <ContactsDocument />
      </div>
    </>
  )
}

export default function CategoryTitle({
  title,
  subtitle,
  description,
}: {
  title: string
  subtitle: string
  description: string
}) {
  return (
    <div className="text-center mb-2">
      <h5 className="text-[#1EB5FF] text-[18px]">{title}</h5>
      <h4 className="text-white my-2 text-3xl font-semibold">{subtitle}</h4>
      <p className="text-[#D4D4D8] text-[18px] mb-5">{description}</p>
    </div>
  )
}

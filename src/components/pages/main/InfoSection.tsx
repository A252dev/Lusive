export default async function InfoSection() {
  return (
    <>
      <section className="flex justify-around relative py-13">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="-z-10 absolute inset-0 h-full w-full object-cover brightness-110"
        >
          <source src="/img/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#070D22] via-[#070D22]/40 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#070D22] via-[#070D22]/40 to-transparent pointer-events-none" />

        <div className="mx-auto flex justify-between min-w-[50%] relative z-10">
          <div className="flex flex-col text-center">
            <h3 className="text-white font-[550] text-5xl">3,5M+</h3>
            <p className="text-[#D4D4D8] mt-5 text-[18px]">Products Sold</p>
          </div>

          <div className="flex flex-col text-center">
            <h3 className="text-white font-[550] text-5xl">200K+</h3>
            <p className="text-[#D4D4D8] mt-5 text-[18px]">
              Satisfied Customers
            </p>
          </div>

          <div className="flex flex-col text-center">
            <h3 className="text-white font-[550] text-5xl">4.99</h3>
            <p className="text-[#D4D4D8] mt-5 text-[18px]">Average Rating</p>
          </div>
        </div>
      </section>
    </>
  )
}

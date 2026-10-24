export default function Hero() {
  return (
    <>
      <section>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="-z-10 absolute inset-0 h-full w-full object-cover brightness-50"
        >
          <source src="/img/hero.webm" type="video/webm" />
        </video>

        {/* Gradient fading into page background */}
        <div className="-z-10 absolute inset-0 bg-linear-to-b from-transparent via-[#070D22]/30 to-[#070D22]" />

        {/* Hero content */}
        {/* <div className="relative z-10"></div> */}
      </section>
    </>
  )
}

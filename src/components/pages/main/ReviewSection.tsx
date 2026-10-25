"use client"

import { motion } from "motion/react"

interface IReview {
  id: number
  text: string
  author: string
  timestamp: string
  grade: string
}
;[]

export default function ReviewSection() {
  const reviews: IReview[] = [
    {
      id: 0,
      text: "Хороший магазин. Не работает нихуя",
      author: "Lucik",
      timestamp: "1 hour ago",
      grade: "★★★★",
    },
    {
      id: 1,
      text: "Все круто. Спасибо большой",
      author: "Jezik",
      timestamp: "4 hours ago",
      grade: "★★★★★",
    },
    {
      id: 2,
      text: "Взял КС и не пожалел",
      author: "Osm@n",
      timestamp: "4 hours ago",
      grade: "★★★★★",
    },
    {
      id: 3,
      text: "3.14dor. Нихуя не работает",
      author: "Ivan",
      timestamp: "3 hours ago",
      grade: "★",
    },
    {
      id: 4,
      text: "ТЫ АХУЕЛ БЛЯТЬ?",
      author: "Lusiv",
      timestamp: "5 hours ago",
      grade: "★",
    },
    {
      id: 5,
      text: "Как скачать?",
      author: "Kacper",
      timestamp: "5 hours ago",
      grade: "★★",
    },
    {
      id: 6,
      text: "The best shop in the all world!",
      author: "4epushka",
      timestamp: "4 hours ago",
      grade: "★★★★★",
    },
    {
      id: 7,
      text: "Ja pierdole jaki fajny sklep",
      author: "Oskar",
      timestamp: "5 hours ago",
      grade: "★★★★★",
    },
  ]

  function ReviewCard(props: { review: IReview }) {
    return (
      <div className="w-[360px] shrink-0 rounded-xl border border-white/5 bg-[#0b122d] p-5">
        <div className="mb-2 text-xl tracking-wider text-blue-500">
          {props.review.grade}
        </div>

        <p className="mb-5 whitespace-nowrap text-gray-200">
          {props.review.text}
        </p>

        <div className="flex justify-between text-sm text-gray-400">
          <span>{props.review.author}</span>
          <span className="font-medium">{props.review.timestamp}</span>
        </div>
      </div>
    )
  }

  function ReviewRow({ reverse = false, duration = 40 }) {
    return (
      <div className="overflow-hidden">
        <motion.div
          className="flex w-max gap-5"
          animate={{
            x: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
          }}
          transition={{
            duration,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {reviews.map((review, index) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </motion.div>
      </div>
    )
  }

  return (
    <>
      <section className="my-20">
        <div className="text-center mb-2">
          <h5 className="text-[#1EB5FF] text-[18px]">Customer Reviews</h5>
          <h4 className="text-white my-2 text-3xl font-semibold">
            Hear from our buyers
          </h4>
          <p className="text-[#D4D4D8] text-[18px] mb-5">
            You don't have to take our word for it. Here's what our customers
            say.
          </p>
        </div>

        <section className="relative flex flex-col gap-4 overflow-hidden bg-[#070d22] py-2">
          <ReviewRow duration={45} />
          <ReviewRow reverse duration={55} />
          <ReviewRow duration={50} />

          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#070d22] to-transparent" />

          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#070d22] to-transparent" />
        </section>
      </section>
    </>
  )
}

"use client"

import { motion } from "motion/react"

interface IReview {
  id: number
  text: string
  author: string
  timestamp: string
}
;[]

export default function ReviewSection() {
  const reviews: IReview[] = [
    {
      id: 0,
      text: "0",
      author: "0",
      timestamp: "17 hours ago",
    },
    {
      id: 1,
      text: "1",
      author: "1",
      timestamp: "17 hours ago",
    },
    {
      id: 2,
      text: "2",
      author: "2",
      timestamp: "17 hours ago",
    },
    {
      id: 3,
      text: "3",
      author: "3",
      timestamp: "17 hours ago",
    },
    {
      id: 4,
      text: "4",
      author: "4",
      timestamp: "17 hours ago",
    },
    {
      id: 5,
      text: "5",
      author: "5",
      timestamp: "17 hours ago",
    },
    {
      id: 6,
      text: "6",
      author: "6",
      timestamp: "17 hours ago",
    },
    {
      id: 7,
      text: "7",
      author: "7",
      timestamp: "17 hours ago",
    },
  ]

  function ReviewCard(props: { review: IReview }) {
    return (
      <div className="w-[360px] shrink-0 rounded-xl border border-white/5 bg-[#0b122d] p-5">
        <div className="mb-2 text-xl tracking-wider text-blue-500">★★★★★</div>

        <p className="mb-5 whitespace-nowrap text-gray-200">
          {props.review.text}
        </p>

        <div className="flex justify-between text-sm text-gray-400">
          <span>{props.review.author}</span>
          <span>{props.review.timestamp}</span>
        </div>
      </div>
    )
  }

  function ReviewRow({ reverse = false, duration = 40 }) {
    const items = reviews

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
      <section>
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

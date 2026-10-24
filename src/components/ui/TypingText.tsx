"use client"

import { useEffect, useState } from "react"

const words = [
  "Gaming Accounts?",
  "HWID Spoofers?",
  "Discord Accounts?",
  "Game Cheats?",
  "Social Accounts?",
]

export default function TypingText() {
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex]

    let delay = deleting ? 50 : 100

    if (!deleting && charIndex === currentWord.length) {
      delay = 1500
    }

    if (deleting && charIndex === 0) {
      delay = 300
    }

    const timer = setTimeout(() => {
      if (!deleting && charIndex === currentWord.length) {
        setDeleting(true)
      } else if (deleting && charIndex === 0) {
        setDeleting(false)
        setWordIndex((prev) => (prev + 1) % words.length)
      } else {
        setCharIndex((prev) => prev + (deleting ? -1 : 1))
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [charIndex, deleting, wordIndex])

  return (
    <span>
      {words[wordIndex].slice(0, charIndex)}
      <span className="animate-pulse">|</span>
    </span>
  )
}

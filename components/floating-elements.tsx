"use client"

import { useEffect, useState } from "react"

export default function FloatingElements() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Elementos flutuantes animados - responsivos */}
      <div
        className="absolute top-20 left-4 sm:left-10 animate-bounce"
        style={{ animationDelay: "0s", animationDuration: "3s" }}
      >
        <div className="text-2xl sm:text-4xl opacity-30">🌟</div>
      </div>

      <div
        className="absolute top-32 right-8 sm:right-20 animate-bounce"
        style={{ animationDelay: "1s", animationDuration: "4s" }}
      >
        <div className="text-xl sm:text-3xl opacity-25">🎈</div>
      </div>

      <div
        className="absolute bottom-40 left-1/4 animate-bounce"
        style={{ animationDelay: "2s", animationDuration: "3.5s" }}
      >
        <div className="text-3xl sm:text-5xl opacity-20">☁️</div>
      </div>

      <div
        className="absolute top-1/2 right-8 sm:right-16 animate-bounce"
        style={{ animationDelay: "0.5s", animationDuration: "4.5s" }}
      >
        <div className="text-xl sm:text-3xl opacity-30">🌈</div>
      </div>

      <div
        className="absolute bottom-20 right-1/3 animate-bounce"
        style={{ animationDelay: "1.5s", animationDuration: "3s" }}
      >
        <div className="text-2xl sm:text-4xl opacity-25">🦋</div>
      </div>

      {/* Elementos decorativos fixos - responsivos */}
      <div className="absolute top-10 left-1/3 w-8 sm:w-16 h-8 sm:h-16 bg-yellow-200/30 rounded-full animate-pulse"></div>
      <div
        className="absolute bottom-32 right-10 w-10 sm:w-20 h-10 sm:h-20 bg-pink-200/30 rounded-full animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>
      <div
        className="absolute top-1/3 left-4 sm:left-8 w-6 sm:w-12 h-6 sm:h-12 bg-blue-200/30 rounded-full animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>
    </div>
  )
}

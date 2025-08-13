"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

interface InteractiveAnimalCardProps {
  name: string
  path: string
  emoji: string
  description: string
  color: string
  funFact: string
}

export default function InteractiveAnimalCard({
  name,
  path,
  emoji,
  description,
  color,
  funFact,
}: InteractiveAnimalCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={path}>
      <Card
        className="animal-card cursor-pointer border-4 border-white shadow-lg hover:shadow-2xl rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-300 h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardContent
          className={`${color} p-4 sm:p-8 text-center space-y-2 sm:space-y-4 relative min-h-[200px] sm:min-h-[250px] flex flex-col justify-center`}
        >
          <div
            className={`text-6xl sm:text-8xl transition-transform duration-300 ${isHovered ? "scale-110 animate-pulse" : ""}`}
          >
            {emoji}
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white drop-shadow-md">{name}</h3>

          {isHovered ? (
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center p-3 sm:p-4 rounded-2xl sm:rounded-3xl">
              <p className="text-sm sm:text-lg font-semibold text-white text-center leading-relaxed">{funFact}</p>
            </div>
          ) : (
            <p className="text-lg sm:text-xl font-semibold text-white/90">{description}</p>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}

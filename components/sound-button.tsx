"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Volume2, VolumeX } from "lucide-react"

interface SoundButtonProps {
  animalSound: string
  animalName: string
}

export default function SoundButton({ animalSound, animalName }: SoundButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  const playSound = () => {
    setIsPlaying(true)
    // Simular som por 2 segundos
    setTimeout(() => setIsPlaying(false), 2000)
  }

  return (
    <Button
      onClick={playSound}
      disabled={isPlaying}
      className="playful-button bg-green-500 hover:bg-green-600 text-white text-lg font-bold font-serif px-6 py-4 rounded-2xl border-4 border-green-300 shadow-lg"
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-6 h-6 mr-2 animate-pulse" />
          {animalSound}!
        </>
      ) : (
        <>
          <VolumeX className="w-6 h-6 mr-2" />
          Ouvir som do {animalName}
        </>
      )}
    </Button>
  )
}

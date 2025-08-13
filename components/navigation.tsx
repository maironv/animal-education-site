"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Home, Menu, X } from "lucide-react"
import { useState } from "react"

const animals = [
  { name: "Leão", path: "/leao", emoji: "🦁" },
  { name: "Elefante", path: "/elefante", emoji: "🐘" },
  { name: "Girafa", path: "/girafa", emoji: "🦒" },
  { name: "Macaco", path: "/macaco", emoji: "🐵" },
  { name: "Pinguim", path: "/pinguim", emoji: "🐧" },
  { name: "Borboleta", path: "/borboleta", emoji: "🦋" },
  { name: "Tigre", path: "/tigre", emoji: "🐅" },
  { name: "Urso", path: "/urso", emoji: "🐻" },
  { name: "Lobo", path: "/lobo", emoji: "🐺" },
  { name: "Raposa", path: "/raposa", emoji: "🦊" },
  { name: "Coelho", path: "/coelho", emoji: "🐰" },
  { name: "Gato", path: "/gato", emoji: "🐱" },
  { name: "Cachorro", path: "/cachorro", emoji: "🐶" },
  { name: "Cavalo", path: "/cavalo", emoji: "🐴" },
  { name: "Vaca", path: "/vaca", emoji: "🐄" },
  { name: "Porco", path: "/porco", emoji: "🐷" },
  { name: "Galinha", path: "/galinha", emoji: "🐔" },
  { name: "Pato", path: "/pato", emoji: "🦆" },
  { name: "Peixe", path: "/peixe", emoji: "🐟" },
  { name: "Tubarão", path: "/tubarao", emoji: "🦈" },
  { name: "Polvo", path: "/polvo", emoji: "🐙" },
]

export default function Navigation() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white/90 backdrop-blur-sm shadow-lg rounded-3xl mx-2 sm:mx-4 my-2 sm:my-4 p-3 sm:p-4">
      {/* Desktop Navigation */}
      <div className="hidden lg:flex flex-wrap items-center justify-center gap-2">
        {/* Botão Home */}
        <Link href="/">
          <Button
            variant={pathname === "/" ? "default" : "outline"}
            size="sm"
            className="playful-button bg-red-500 hover:bg-red-600 text-white border-4 border-red-300 rounded-2xl text-base font-bold font-serif px-4 py-2"
          >
            <Home className="w-5 h-5 mr-1" />
            Início
          </Button>
        </Link>

        {/* Botões dos Animais */}
        {animals.map((animal) => (
          <Link key={animal.path} href={animal.path}>
            <Button
              variant={pathname === animal.path ? "default" : "outline"}
              size="sm"
              className={`playful-button border-4 rounded-2xl text-sm font-bold font-serif px-3 py-2 ${
                pathname === animal.path
                  ? "bg-orange-500 hover:bg-orange-600 text-white border-orange-300"
                  : "bg-white hover:bg-orange-50 text-orange-600 border-orange-200"
              }`}
            >
              <span className="text-lg mr-1">{animal.emoji}</span>
              <span className="hidden xl:inline">{animal.name}</span>
            </Button>
          </Link>
        ))}
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between">
          {/* Home Button */}
          <Link href="/">
            <Button
              variant={pathname === "/" ? "default" : "outline"}
              size="sm"
              className="playful-button bg-red-500 hover:bg-red-600 text-white border-4 border-red-300 rounded-2xl text-base font-bold font-serif px-4 py-2"
            >
              <Home className="w-5 h-5 mr-1" />
              <span className="hidden sm:inline">Início</span>
            </Button>
          </Link>

          {/* Menu Toggle */}
          <Button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="playful-button bg-blue-500 hover:bg-blue-600 text-white border-4 border-blue-300 rounded-2xl text-base font-bold font-serif px-4 py-2"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span className="ml-2 hidden sm:inline">Animais</span>
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-96 overflow-y-auto">
            {animals.map((animal) => (
              <Link key={animal.path} href={animal.path} onClick={() => setIsMenuOpen(false)}>
                <Button
                  variant={pathname === animal.path ? "default" : "outline"}
                  size="sm"
                  className={`playful-button w-full border-4 rounded-2xl text-xs font-bold font-serif px-2 py-3 ${
                    pathname === animal.path
                      ? "bg-orange-500 hover:bg-orange-600 text-white border-orange-300"
                      : "bg-white hover:bg-orange-50 text-orange-600 border-orange-200"
                  }`}
                >
                  <span className="text-lg block">{animal.emoji}</span>
                  <span className="text-xs block mt-1">{animal.name}</span>
                </Button>
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}

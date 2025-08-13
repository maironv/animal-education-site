import type React from "react"
import Navigation from "./navigation"

interface PageLayoutProps {
  children: React.ReactNode
  className?: string
}

export default function PageLayout({ children, className = "" }: PageLayoutProps) {
  return (
    <div className="min-h-screen cloud-bg">
      <Navigation />
      <main className={`container mx-auto px-2 sm:px-4 pb-4 sm:pb-8 ${className}`}>{children}</main>

      {/* Elementos decorativos de fundo - responsivos */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        {/* Nuvens decorativas - ajustadas para mobile */}
        <div className="absolute top-10 left-2 sm:left-10 w-12 sm:w-20 h-8 sm:h-12 bg-white/40 rounded-full"></div>
        <div className="absolute top-20 right-4 sm:right-20 w-10 sm:w-16 h-6 sm:h-10 bg-white/30 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-16 sm:w-24 h-10 sm:h-14 bg-white/35 rounded-full"></div>

        {/* Flores decorativas - responsivas */}
        <div className="absolute bottom-10 right-4 sm:right-10 text-2xl sm:text-4xl opacity-20">🌸</div>
        <div className="absolute bottom-32 left-4 sm:left-16 text-xl sm:text-3xl opacity-25">🌻</div>
        <div className="absolute top-1/2 right-2 sm:right-8 text-lg sm:text-2xl opacity-20">🌺</div>
      </div>
    </div>
  )
}

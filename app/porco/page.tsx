import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SoundButton from "@/components/sound-button"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function PorcoPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-pink-600 drop-shadow-lg">PORCO</h1>
          <p className="text-3xl md:text-4xl font-bold text-orange-600">O Inteligente da Fazenda!</p>
        </div>

        <div className="text-center">
          <img
            src="/cute-pink-pig-mud.png"
            alt="Porco na fazenda"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-pink-300"
            width={600}
            height={400}
          />
        </div>

        <div className="text-center">
          <SoundButton animalSound="OINC OINC" animalName="Porco" />
        </div>

        <Card className="bg-gradient-to-br from-pink-100 to-orange-100 border-4 border-pink-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-pink-700 text-center">Vamos conhecer o Porco!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-pink-200">
                  <h3 className="text-2xl font-bold font-serif text-pink-700 mb-3">Muito inteligente</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O porco é um dos animais mais inteligentes que existem!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-pink-200">
                  <h3 className="text-2xl font-bold font-serif text-pink-700 mb-3">Banho de lama</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Toma banho de lama para se refrescar e proteger a pele do sol!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-pink-200">
                  <h3 className="text-2xl font-bold font-serif text-pink-700 mb-3">Olfato incrível</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Tem um olfato tão bom que consegue encontrar trufas debaixo da terra!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-pink-200">
                  <h3 className="text-2xl font-bold font-serif text-pink-700 mb-3">Limpo</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Ao contrário do que pensam, o porco é um animal muito limpo!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/vaca">
              <Button className="playful-button bg-pink-600 hover:bg-pink-700 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-pink-400">
                <span className="text-2xl mr-2">🐄</span>
                Vaca
              </Button>
            </Link>
            <Link href="/galinha">
              <Button className="playful-button bg-yellow-500 hover:bg-yellow-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-yellow-300">
                <span className="text-2xl mr-2">🐔</span>
                Galinha
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

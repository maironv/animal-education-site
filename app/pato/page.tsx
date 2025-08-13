import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SoundButton from "@/components/sound-button"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function PatoPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-blue-600 drop-shadow-lg">PATO</h1>
          <p className="text-3xl md:text-4xl font-bold text-yellow-600">O Nadador da Lagoa!</p>
        </div>

        <div className="text-center">
          <img
            src="/placeholder.svg?height=400&width=600"
            alt="Pato nadando na lagoa"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-blue-300"
            width={600}
            height={400}
          />
        </div>

        <div className="text-center">
          <SoundButton animalSound="QUACK QUACK" animalName="Pato" />
        </div>

        <Card className="bg-gradient-to-br from-blue-100 to-yellow-100 border-4 border-blue-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-blue-700 text-center">Vamos conhecer o Pato!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-blue-200">
                  <h3 className="text-2xl font-bold font-serif text-blue-700 mb-3">Pés de nadadeira</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Tem pés especiais como nadadeiras que o ajudam a nadar!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-blue-200">
                  <h3 className="text-2xl font-bold font-serif text-blue-700 mb-3">Penas impermeáveis</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Suas penas não deixam a água passar, como uma capa de chuva!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-blue-200">
                  <h3 className="text-2xl font-bold font-serif text-blue-700 mb-3">Bico achatado</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Seu bico largo ajuda a filtrar a comida da água!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-blue-200">
                  <h3 className="text-2xl font-bold font-serif text-blue-700 mb-3">Migração</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Alguns patos voam longas distâncias para lugares mais quentes!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/galinha">
              <Button className="playful-button bg-yellow-500 hover:bg-yellow-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-yellow-300">
                <span className="text-2xl mr-2">🐔</span>
                Galinha
              </Button>
            </Link>
            <Link href="/peixe">
              <Button className="playful-button bg-cyan-500 hover:bg-cyan-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-cyan-300">
                <span className="text-2xl mr-2">🐟</span>
                Peixe
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

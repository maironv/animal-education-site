import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SoundButton from "@/components/sound-button"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function TigrePage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-orange-600 drop-shadow-lg animate-pulse">
            TIGRE
          </h1>
          <p className="text-3xl md:text-4xl font-bold text-red-600">O Felino Listrado!</p>
        </div>

        <div className="text-center">
          <div className="relative group inline-block">
            <img
              src="/cartoon-asian-tiger.png"
              alt="Tigre na selva asiática"
              className="mx-auto rounded-3xl shadow-2xl border-8 border-orange-300 transition-transform duration-300 group-hover:scale-105"
              width={600}
              height={400}
            />
          </div>
        </div>

        <div className="text-center">
          <SoundButton animalSound="GRRRR" animalName="Tigre" />
        </div>

        <Card className="bg-gradient-to-br from-orange-100 to-red-100 border-4 border-orange-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-orange-700 text-center">Vamos conhecer o Tigre!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-orange-200 hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-2xl font-bold font-serif text-orange-700 mb-3">Listras únicas</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Cada tigre tem listras diferentes! É como se cada um tivesse sua própria impressão digital!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-orange-200 hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-2xl font-bold font-serif text-orange-700 mb-3">Nadador</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Diferente dos outros felinos, o tigre adora água e é um excelente nadador!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-orange-200 hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-2xl font-bold font-serif text-orange-700 mb-3">Caçador noturno</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O tigre prefere caçar à noite quando consegue se esconder melhor!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-orange-200 hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-2xl font-bold font-serif text-orange-700 mb-3">Força</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    É um dos felinos mais fortes do mundo e pode pular até 10 metros!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/leao">
              <Button className="playful-button bg-yellow-500 hover:bg-yellow-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-yellow-300 transform hover:scale-110 transition-all duration-300">
                <span className="text-2xl mr-2">🦁</span>
                Leão
              </Button>
            </Link>
            <Link href="/urso">
              <Button className="playful-button bg-brown-500 hover:bg-brown-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-brown-300 transform hover:scale-110 transition-all duration-300">
                <span className="text-2xl mr-2">🐻</span>
                Urso
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

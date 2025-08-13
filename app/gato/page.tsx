import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SoundButton from "@/components/sound-button"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function GatoPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-gray-600 drop-shadow-lg">GATO</h1>
          <p className="text-3xl md:text-4xl font-bold text-orange-600">O Amigo Carinhoso!</p>
        </div>

        <div className="text-center">
          <img
            src="/gato-fofo-desenho.png"
            alt="Gato brincando em casa"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-gray-300"
            width={600}
            height={400}
          />
        </div>

        <div className="text-center">
          <SoundButton animalSound="MIAU" animalName="Gato" />
        </div>

        <Card className="bg-gradient-to-br from-gray-100 to-orange-100 border-4 border-gray-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-gray-700 text-center">Vamos conhecer o Gato!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Ronronar</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Quando está feliz, o gato faz um barulhinho gostoso chamado ronronar!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Equilibrista</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Os gatos têm um equilíbrio incrível e sempre caem de pé!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Visão noturna</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Conseguem enxergar muito bem no escuro, como super-heróis!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Limpeza</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Passam muito tempo se limpando com a língua áspera!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/coelho">
              <Button className="playful-button bg-pink-500 hover:bg-pink-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-pink-300">
                <span className="text-2xl mr-2">🐰</span>
                Coelho
              </Button>
            </Link>
            <Link href="/cachorro">
              <Button className="playful-button bg-amber-600 hover:bg-amber-700 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-amber-400">
                <span className="text-2xl mr-2">🐶</span>
                Cachorro
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

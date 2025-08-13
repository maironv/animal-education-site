import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SoundButton from "@/components/sound-button"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function CachorroPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-amber-600 drop-shadow-lg">CACHORRO</h1>
          <p className="text-3xl md:text-4xl font-bold text-red-600">O Melhor Amigo!</p>
        </div>

        <div className="text-center">
          <img
            src="/golden-retriever-cartoon.png"
            alt="Cachorro brincando no parque"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-amber-300"
            width={600}
            height={400}
          />
        </div>

        <div className="text-center">
          <SoundButton animalSound="AU AU" animalName="Cachorro" />
        </div>

        <Card className="bg-gradient-to-br from-amber-100 to-red-100 border-4 border-amber-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-amber-700 text-center">Vamos conhecer o Cachorro!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-amber-200">
                  <h3 className="text-2xl font-bold font-serif text-amber-700 mb-3">Fiel</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O cachorro é conhecido por ser o melhor amigo do homem!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-amber-200">
                  <h3 className="text-2xl font-bold font-serif text-amber-700 mb-3">Olfato</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Tem um olfato incrível, mil vezes melhor que o nosso!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-amber-200">
                  <h3 className="text-2xl font-bold font-serif text-amber-700 mb-3">Brincalhão</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Adora brincar de buscar a bolinha e correr no parque!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-amber-200">
                  <h3 className="text-2xl font-bold font-serif text-amber-700 mb-3">Protetor</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Protege a família e a casa com muito amor e coragem!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/gato">
              <Button className="playful-button bg-gray-500 hover:bg-gray-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-gray-300">
                <span className="text-2xl mr-2">🐱</span>
                Gato
              </Button>
            </Link>
            <Link href="/cavalo">
              <Button className="playful-button bg-amber-700 hover:bg-amber-800 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-amber-500">
                <span className="text-2xl mr-2">🐴</span>
                Cavalo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

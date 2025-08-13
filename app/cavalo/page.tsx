import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SoundButton from "@/components/sound-button"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function CavaloPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-amber-700 drop-shadow-lg">CAVALO</h1>
          <p className="text-3xl md:text-4xl font-bold text-green-600">O Corredor Elegante!</p>
        </div>

        <div className="text-center">
          <img
            src="/brown-horse-cartoon.png"
            alt="Cavalo galopando no campo"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-amber-400"
            width={600}
            height={400}
          />
        </div>

        <div className="text-center">
          <SoundButton animalSound="HIIIII" animalName="Cavalo" />
        </div>

        <Card className="bg-gradient-to-br from-amber-100 to-green-100 border-4 border-amber-400 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-amber-800 text-center">Vamos conhecer o Cavalo!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-amber-300">
                  <h3 className="text-2xl font-bold font-serif text-amber-800 mb-3">Velocidade</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O cavalo pode correr até 70 quilômetros por hora!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-amber-300">
                  <h3 className="text-2xl font-bold font-serif text-amber-800 mb-3">Crina linda</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Sua crina balança no vento quando ele corre pelo campo!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-amber-300">
                  <h3 className="text-2xl font-bold font-serif text-amber-800 mb-3">Amigo do homem</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Há milhares de anos ajuda as pessoas no trabalho e transporte!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-amber-300">
                  <h3 className="text-2xl font-bold font-serif text-amber-800 mb-3">Memória</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Tem uma memória excelente e reconhece pessoas e lugares!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/cachorro">
              <Button className="playful-button bg-amber-600 hover:bg-amber-700 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-amber-400">
                <span className="text-2xl mr-2">🐶</span>
                Cachorro
              </Button>
            </Link>
            <Link href="/vaca">
              <Button className="playful-button bg-pink-600 hover:bg-pink-700 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-pink-400">
                <span className="text-2xl mr-2">🐄</span>
                Vaca
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

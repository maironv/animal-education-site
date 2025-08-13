import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function PolvoPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-purple-600 drop-shadow-lg">POLVO</h1>
          <p className="text-3xl md:text-4xl font-bold text-pink-600">O Mágico do Mar!</p>
        </div>

        <div className="text-center">
          <img
            src="/placeholder.svg?height=400&width=600"
            alt="Polvo no fundo do mar"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-purple-300"
            width={600}
            height={400}
          />
        </div>

        <Card className="bg-gradient-to-br from-purple-100 to-pink-100 border-4 border-purple-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-purple-700 text-center">Vamos conhecer o Polvo!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-purple-200">
                  <h3 className="text-2xl font-bold font-serif text-purple-700 mb-3">Oito tentáculos</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O polvo tem oito braços chamados tentáculos cheios de ventosas!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-purple-200">
                  <h3 className="text-2xl font-bold font-serif text-purple-700 mb-3">Muda de cor</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Consegue mudar de cor como um camaleão para se esconder!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-purple-200">
                  <h3 className="text-2xl font-bold font-serif text-purple-700 mb-3">Muito inteligente</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    É um dos animais marinhos mais inteligentes que existem!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-purple-200">
                  <h3 className="text-2xl font-bold font-serif text-purple-700 mb-3">Tinta especial</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Quando se sente em perigo, solta uma tinta escura para fugir!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/tubarao">
              <Button className="playful-button bg-gray-600 hover:bg-gray-700 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-gray-400">
                <span className="text-2xl mr-2">🦈</span>
                Tubarão
              </Button>
            </Link>
            <Link href="/leao">
              <Button className="playful-button bg-yellow-500 hover:bg-yellow-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-yellow-300">
                <span className="text-2xl mr-2">🦁</span>
                Leão
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

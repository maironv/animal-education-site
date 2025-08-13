import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function PeixePage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-cyan-600 drop-shadow-lg">PEIXE</h1>
          <p className="text-3xl md:text-4xl font-bold text-blue-600">O Habitante do Mar!</p>
        </div>

        <div className="text-center">
          <img
            src="/placeholder.svg?height=400&width=600"
            alt="Peixes coloridos no oceano"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-cyan-300"
            width={600}
            height={400}
          />
        </div>

        <Card className="bg-gradient-to-br from-cyan-100 to-blue-100 border-4 border-cyan-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-cyan-700 text-center">Vamos conhecer o Peixe!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-cyan-200">
                  <h3 className="text-2xl font-bold font-serif text-cyan-700 mb-3">Respira na água</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O peixe respira através das guelras, retirando oxigênio da água!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-cyan-200">
                  <h3 className="text-2xl font-bold font-serif text-cyan-700 mb-3">Escamas brilhantes</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Suas escamas brilham como joias debaixo da água!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-cyan-200">
                  <h3 className="text-2xl font-bold font-serif text-cyan-700 mb-3">Nadadeiras</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Usa suas nadadeiras para nadar rapidamente pela água!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-cyan-200">
                  <h3 className="text-2xl font-bold font-serif text-cyan-700 mb-3">Cardumes</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Muitos peixes nadam juntos em grupos chamados cardumes!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/pato">
              <Button className="playful-button bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-blue-300">
                <span className="text-2xl mr-2">🦆</span>
                Pato
              </Button>
            </Link>
            <Link href="/tubarao">
              <Button className="playful-button bg-gray-600 hover:bg-gray-700 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-gray-400">
                <span className="text-2xl mr-2">🦈</span>
                Tubarão
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

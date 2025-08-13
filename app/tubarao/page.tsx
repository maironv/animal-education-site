import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function TubaraoPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-gray-600 drop-shadow-lg">TUBARÃO</h1>
          <p className="text-3xl md:text-4xl font-bold text-blue-600">O Guardião do Oceano!</p>
        </div>

        <div className="text-center">
          <img
            src="/placeholder.svg?height=400&width=600"
            alt="Tubarão amigável no oceano"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-gray-300"
            width={600}
            height={400}
          />
        </div>

        <Card className="bg-gradient-to-br from-gray-100 to-blue-100 border-4 border-gray-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-gray-700 text-center">Vamos conhecer o Tubarão!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Nadador rápido</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O tubarão é um dos nadadores mais rápidos do oceano!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Dentes especiais</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Seus dentes crescem a vida toda, como se fossem renovados!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Sentidos aguçados</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Consegue sentir o cheiro e movimento de outros peixes de longe!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Importante</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Ajuda a manter o oceano equilibrado e saudável!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/peixe">
              <Button className="playful-button bg-cyan-500 hover:bg-cyan-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-cyan-300">
                <span className="text-2xl mr-2">🐟</span>
                Peixe
              </Button>
            </Link>
            <Link href="/polvo">
              <Button className="playful-button bg-purple-500 hover:bg-purple-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-purple-300">
                <span className="text-2xl mr-2">🐙</span>
                Polvo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

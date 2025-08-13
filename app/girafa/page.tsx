import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function GirafaPage() {
  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Título do Animal */}
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-orange-600 drop-shadow-lg">GIRAFA</h1>
          <p className="text-3xl md:text-4xl font-bold text-yellow-600">A Mais Alta do Mundo!</p>
        </div>

        {/* Imagem Principal */}
        <div className="text-center">
          <img
            src="/cartoon-giraffe-savanna.png"
            alt="Girafa comendo folhas de árvore alta"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-orange-300"
            width={600}
            height={400}
          />
        </div>

        {/* Informações do Animal */}
        <Card className="bg-gradient-to-br from-orange-100 to-yellow-100 border-4 border-orange-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-orange-700 text-center">Vamos conhecer a Girafa!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-orange-200">
                  <h3 className="text-2xl font-bold font-serif text-orange-700 mb-3">Pescoço</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    A girafa tem o pescoço mais comprido de todos os animais! Pode ter 2 metros!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-orange-200">
                  <h3 className="text-2xl font-bold font-serif text-orange-700 mb-3">Comida</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Ela come folhas das árvores mais altas que outros animais não conseguem alcançar!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-orange-200">
                  <h3 className="text-2xl font-bold font-serif text-orange-700 mb-3">Manchas</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Cada girafa tem manchas diferentes, como se fossem impressões digitais!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-orange-200">
                  <h3 className="text-2xl font-bold font-serif text-orange-700 mb-3">Língua</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    A língua da girafa é azul e pode ter 50 centímetros de comprimento!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navegação para outros animais */}
        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/macaco">
              <Button className="playful-button bg-green-500 hover:bg-green-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-green-300">
                <span className="text-2xl mr-2">🐵</span>
                Macaco
              </Button>
            </Link>
            <Link href="/pinguim">
              <Button className="playful-button bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-blue-300">
                <span className="text-2xl mr-2">🐧</span>
                Pinguim
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

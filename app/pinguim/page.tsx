import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function PinguimPage() {
  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Título do Animal */}
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-blue-600 drop-shadow-lg">PINGUIM</h1>
          <p className="text-3xl md:text-4xl font-bold text-cyan-600">O Nadador do Gelo!</p>
        </div>

        {/* Imagem Principal */}
        <div className="text-center">
          <img
            src="/cartoon-penguin-family.png"
            alt="Família de pinguins no gelo"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-blue-300"
            width={600}
            height={400}
          />
        </div>

        {/* Informações do Animal */}
        <Card className="bg-gradient-to-br from-blue-100 to-cyan-100 border-4 border-blue-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-blue-700 text-center">Vamos conhecer o Pinguim!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-blue-200">
                  <h3 className="text-2xl font-bold font-serif text-blue-700 mb-3">Onde vive?</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O pinguim vive em lugares muito frios, cheios de gelo e neve!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-blue-200">
                  <h3 className="text-2xl font-bold font-serif text-blue-700 mb-3">Nadador</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Ele não voa, mas é um excelente nadador e pode mergulhar muito fundo!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-blue-200">
                  <h3 className="text-2xl font-bold font-serif text-blue-700 mb-3">Roupa especial</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    As penas do pinguim são como um casaco que o mantém quentinho!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-blue-200">
                  <h3 className="text-2xl font-bold font-serif text-blue-700 mb-3">Caminhada</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Eles andam de um jeito engraçadinho, balançando de um lado para o outro!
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
            <Link href="/borboleta">
              <Button className="playful-button bg-purple-500 hover:bg-purple-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-purple-300">
                <span className="text-2xl mr-2">🦋</span>
                Borboleta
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

import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function ElefantePage() {
  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Título do Animal */}
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-gray-600 drop-shadow-lg">ELEFANTE</h1>
          <p className="text-3xl md:text-4xl font-bold text-blue-600">O Gigante Gentil!</p>
        </div>

        {/* Imagem Principal */}
        <div className="text-center">
          <img
            src="/cartoon-elephant-family.png"
            alt="Família de elefantes na África"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-gray-300"
            width={600}
            height={400}
          />
        </div>

        {/* Informações do Animal */}
        <Card className="bg-gradient-to-br from-gray-100 to-blue-100 border-4 border-gray-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-gray-700 text-center">Vamos conhecer o Elefante!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Tamanho</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O elefante é o maior animal que vive na terra! Ele pode ser maior que um carro!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">A tromba</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    A tromba do elefante é como um braço muito forte que ele usa para pegar coisas!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Memória</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Os elefantes têm uma memória incrível! Eles nunca esquecem dos amigos!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Banho</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Eles adoram tomar banho de lama para se refrescar e proteger a pele!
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
            <Link href="/leao">
              <Button className="playful-button bg-yellow-500 hover:bg-yellow-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-yellow-300">
                <span className="text-2xl mr-2">🦁</span>
                Leão
              </Button>
            </Link>
            <Link href="/girafa">
              <Button className="playful-button bg-orange-500 hover:bg-orange-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-orange-300">
                <span className="text-2xl mr-2">🦒</span>
                Girafa
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

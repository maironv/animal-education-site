import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function BorboletaPage() {
  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Título do Animal */}
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-purple-600 drop-shadow-lg">BORBOLETA</h1>
          <p className="text-3xl md:text-4xl font-bold text-pink-600">A Bailarina das Flores!</p>
        </div>

        {/* Imagem Principal */}
        <div className="text-center">
          <img
            src="/colorful-butterfly-garden.png"
            alt="Borboleta colorida voando entre flores"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-purple-300"
            width={600}
            height={400}
          />
        </div>

        {/* Informações do Animal */}
        <Card className="bg-gradient-to-br from-purple-100 to-pink-100 border-4 border-purple-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-purple-700 text-center">Vamos conhecer a Borboleta!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-purple-200">
                  <h3 className="text-2xl font-bold font-serif text-purple-700 mb-3">Asas coloridas</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    A borboleta tem asas lindas e coloridas que brilham no sol como um arco-íris!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-purple-200">
                  <h3 className="text-2xl font-bold font-serif text-purple-700 mb-3">Transformação</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Ela nasce como uma lagartinha e depois vira uma borboleta linda!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-purple-200">
                  <h3 className="text-2xl font-bold font-serif text-purple-700 mb-3">Comida</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Ela bebe o néctar doce das flores com uma língua comprida como um canudinho!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-purple-200">
                  <h3 className="text-2xl font-bold font-serif text-purple-700 mb-3">Ajudante</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Quando visita as flores, ela ajuda as plantas a fazer sementes novas!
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
            <Link href="/elefante">
              <Button className="playful-button bg-gray-500 hover:bg-gray-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-gray-300">
                <span className="text-2xl mr-2">🐘</span>
                Elefante
              </Button>
            </Link>
            <Link href="/macaco">
              <Button className="playful-button bg-green-500 hover:bg-green-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-green-300">
                <span className="text-2xl mr-2">🐵</span>
                Macaco
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

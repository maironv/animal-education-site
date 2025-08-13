import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SoundButton from "@/components/sound-button"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function LeaoPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Título do Animal */}
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-yellow-600 drop-shadow-lg animate-pulse">
            LEÃO
          </h1>
          <p className="text-3xl md:text-4xl font-bold text-orange-600">O Rei da Selva!</p>
        </div>

        {/* Imagem Principal */}
        <div className="text-center">
          <div className="relative group inline-block">
            <img
              src="/cartoon-lion-savanna.png"
              alt="Leão amigável na savana africana"
              className="mx-auto rounded-3xl shadow-2xl border-8 border-yellow-300 transition-transform duration-300 group-hover:scale-105"
              width={600}
              height={400}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/20 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        </div>

        {/* Botão de Som */}
        <div className="text-center">
          <SoundButton animalSound="ROAAAAR" animalName="Leão" />
        </div>

        {/* Informações do Animal */}
        <Card className="bg-gradient-to-br from-yellow-100 to-orange-100 border-4 border-yellow-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-yellow-700 text-center">Vamos conhecer o Leão!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-yellow-200 hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-2xl font-bold font-serif text-yellow-700 mb-3">Onde vive?</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O leão vive na África, em lugares com muito mato e árvores chamados de savana!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-yellow-200 hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-2xl font-bold font-serif text-yellow-700 mb-3">O que come?</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O leão é carnívoro, isso quer dizer que ele come carne de outros animais.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-yellow-200 hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-2xl font-bold font-serif text-yellow-700 mb-3">Curiosidade!</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O rugido do leão pode ser ouvido a 8 quilômetros de distância! ROAAAAR!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-yellow-200 hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-2xl font-bold font-serif text-yellow-700 mb-3">Família</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Os leões vivem em grupos chamados "alcateias" com papai, mamãe e filhotes!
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
              <Button className="playful-button bg-gray-500 hover:bg-gray-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-gray-300 transform hover:scale-110 transition-all duration-300">
                <span className="text-2xl mr-2">🐘</span>
                Elefante
              </Button>
            </Link>
            <Link href="/girafa">
              <Button className="playful-button bg-orange-500 hover:bg-orange-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-orange-300 transform hover:scale-110 transition-all duration-300">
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

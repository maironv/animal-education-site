import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function MacacoPage() {
  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Título do Animal */}
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-green-600 drop-shadow-lg">MACACO</h1>
          <p className="text-3xl md:text-4xl font-bold text-brown-600">O Acrobata da Floresta!</p>
        </div>

        {/* Imagem Principal */}
        <div className="text-center">
          <img
            src="/cartoon-monkey-jungle.png"
            alt="Macaco brincando nas árvores da floresta"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-green-300"
            width={600}
            height={400}
          />
        </div>

        {/* Informações do Animal */}
        <Card className="bg-gradient-to-br from-green-100 to-yellow-100 border-4 border-green-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-green-700 text-center">Vamos conhecer o Macaco!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-green-200">
                  <h3 className="text-2xl font-bold font-serif text-green-700 mb-3">Onde vive?</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O macaco vive nas árvores da floresta e é muito bom em pular de galho em galho!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-green-200">
                  <h3 className="text-2xl font-bold font-serif text-green-700 mb-3">Comida favorita</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Eles adoram bananas, mas também comem frutas, folhas e sementes!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-green-200">
                  <h3 className="text-2xl font-bold font-serif text-green-700 mb-3">Cauda</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    A cauda do macaco é como um quinto braço que o ajuda a se equilibrar!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-green-200">
                  <h3 className="text-2xl font-bold font-serif text-green-700 mb-3">Inteligente</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Os macacos são muito espertos e conseguem usar gravetos como ferramentas!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navegação para outros animais */}
        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-purple-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/pinguim">
              <Button className="playful-button bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-blue-300">
                <span className="text-2xl mr-2">🐧</span>
                Pinguim
              </Button>
            </Link>
            <Link href="/borboleta">
              <Button className="playful-button bg-purple-500 hover:bg-purple-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-purple-300">
                <span className="text-2xl mr-2">🦋</span>
                Borboleta
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

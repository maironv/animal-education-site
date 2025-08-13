import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function RaposaPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-red-600 drop-shadow-lg">RAPOSA</h1>
          <p className="text-3xl md:text-4xl font-bold text-orange-600">A Esperta da Floresta!</p>
        </div>

        <div className="text-center">
          <img
            src="/raposa-vermelha-esperta.png"
            alt="Raposa na floresta"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-red-300"
            width={600}
            height={400}
          />
        </div>

        <Card className="bg-gradient-to-br from-red-100 to-orange-100 border-4 border-red-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-red-700 text-center">Vamos conhecer a Raposa!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-red-200">
                  <h3 className="text-2xl font-bold font-serif text-red-700 mb-3">Muito esperta</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    A raposa é conhecida por ser muito inteligente e astuta!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-red-200">
                  <h3 className="text-2xl font-bold font-serif text-red-700 mb-3">Cauda fofa</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Sua cauda peluda a ajuda a se equilibrar e se manter aquecida!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-red-200">
                  <h3 className="text-2xl font-bold font-serif text-red-700 mb-3">Audição</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Tem uma audição incrível e consegue ouvir um ratinho debaixo da neve!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-red-200">
                  <h3 className="text-2xl font-bold font-serif text-red-700 mb-3">Adaptável</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Pode viver em florestas, desertos e até mesmo nas cidades!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/lobo">
              <Button className="playful-button bg-gray-600 hover:bg-gray-700 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-gray-400">
                <span className="text-2xl mr-2">🐺</span>
                Lobo
              </Button>
            </Link>
            <Link href="/coelho">
              <Button className="playful-button bg-pink-500 hover:bg-pink-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-pink-300">
                <span className="text-2xl mr-2">🐰</span>
                Coelho
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

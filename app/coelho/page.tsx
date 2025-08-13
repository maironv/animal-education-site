import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function CoelhoPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-pink-600 drop-shadow-lg">COELHO</h1>
          <p className="text-3xl md:text-4xl font-bold text-purple-600">O Saltitante Fofo!</p>
        </div>

        <div className="text-center">
          <img
            src="/coelho-branco-campo-cenouras.png"
            alt="Coelho saltando no campo"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-pink-300"
            width={600}
            height={400}
          />
        </div>

        <Card className="bg-gradient-to-br from-pink-100 to-purple-100 border-4 border-pink-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-pink-700 text-center">Vamos conhecer o Coelho!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-pink-200">
                  <h3 className="text-2xl font-bold font-serif text-pink-700 mb-3">Pulos altos</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O coelho pode pular até 1 metro de altura com suas pernas fortes!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-pink-200">
                  <h3 className="text-2xl font-bold font-serif text-pink-700 mb-3">Cenouras</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Adora cenouras, mas também come folhas verdes e grama!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-pink-200">
                  <h3 className="text-2xl font-bold font-serif text-pink-700 mb-3">Orelhas grandes</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Suas orelhas compridas ajudam a ouvir perigos de longe!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-pink-200">
                  <h3 className="text-2xl font-bold font-serif text-pink-700 mb-3">Toca</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Vive em tocas debaixo da terra onde fica seguro e quentinho!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/raposa">
              <Button className="playful-button bg-red-500 hover:bg-red-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-red-300">
                <span className="text-2xl mr-2">🦊</span>
                Raposa
              </Button>
            </Link>
            <Link href="/gato">
              <Button className="playful-button bg-gray-500 hover:bg-gray-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-gray-300">
                <span className="text-2xl mr-2">🐱</span>
                Gato
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

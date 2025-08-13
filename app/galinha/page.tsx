import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SoundButton from "@/components/sound-button"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function GalinhaPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-yellow-600 drop-shadow-lg">GALINHA</h1>
          <p className="text-3xl md:text-4xl font-bold text-red-600">A Produtora de Ovos!</p>
        </div>

        <div className="text-center">
          <img
            src="/placeholder.svg?height=400&width=600"
            alt="Galinha com pintinhos"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-yellow-300"
            width={600}
            height={400}
          />
        </div>

        <div className="text-center">
          <SoundButton animalSound="CÓ CÓ CÓ" animalName="Galinha" />
        </div>

        <Card className="bg-gradient-to-br from-yellow-100 to-red-100 border-4 border-yellow-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-yellow-700 text-center">Vamos conhecer a Galinha!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-yellow-200">
                  <h3 className="text-2xl font-bold font-serif text-yellow-700 mb-3">Ovos frescos</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    A galinha bota ovos fresquinhos que comemos no café da manhã!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-yellow-200">
                  <h3 className="text-2xl font-bold font-serif text-yellow-700 mb-3">Pintinhos</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Dos ovos nascem pintinhos amarelos muito fofos!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-yellow-200">
                  <h3 className="text-2xl font-bold font-serif text-yellow-700 mb-3">Mãe protetora</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Protege seus pintinhos debaixo das asas quentinhas!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-yellow-200">
                  <h3 className="text-2xl font-bold font-serif text-yellow-700 mb-3">Ciscando</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Gosta de ciscar a terra procurando minhocas e sementes!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/porco">
              <Button className="playful-button bg-pink-500 hover:bg-pink-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-pink-300">
                <span className="text-2xl mr-2">🐷</span>
                Porco
              </Button>
            </Link>
            <Link href="/pato">
              <Button className="playful-button bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-blue-300">
                <span className="text-2xl mr-2">🦆</span>
                Pato
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

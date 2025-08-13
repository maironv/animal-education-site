import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SoundButton from "@/components/sound-button"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function VacaPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-pink-600 drop-shadow-lg">VACA</h1>
          <p className="text-3xl md:text-4xl font-bold text-green-600">A Produtora de Leite!</p>
        </div>

        <div className="text-center">
          <img
            src="/happy-black-and-white-cow.png"
            alt="Vaca no pasto verde"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-pink-300"
            width={600}
            height={400}
          />
        </div>

        <div className="text-center">
          <SoundButton animalSound="MUUUU" animalName="Vaca" />
        </div>

        <Card className="bg-gradient-to-br from-pink-100 to-green-100 border-4 border-pink-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-pink-700 text-center">Vamos conhecer a Vaca!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-pink-200">
                  <h3 className="text-2xl font-bold font-serif text-pink-700 mb-3">Leite nutritivo</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    A vaca produz o leite que bebemos e que faz bem para nossa saúde!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-pink-200">
                  <h3 className="text-2xl font-bold font-serif text-pink-700 mb-3">Come grama</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Passa o dia inteiro comendo grama verdinha no pasto!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-pink-200">
                  <h3 className="text-2xl font-bold font-serif text-pink-700 mb-3">Estômagos</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Tem quatro estômagos para digerir toda a grama que come!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-pink-200">
                  <h3 className="text-2xl font-bold font-serif text-pink-700 mb-3">Mãe carinhosa</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    A mamãe vaca cuida do bezerro com muito amor e carinho!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/cavalo">
              <Button className="playful-button bg-amber-700 hover:bg-amber-800 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-amber-500">
                <span className="text-2xl mr-2">🐴</span>
                Cavalo
              </Button>
            </Link>
            <Link href="/porco">
              <Button className="playful-button bg-pink-500 hover:bg-pink-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-pink-300">
                <span className="text-2xl mr-2">🐷</span>
                Porco
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

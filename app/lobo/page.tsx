import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SoundButton from "@/components/sound-button"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function LoboPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-gray-600 drop-shadow-lg">LOBO</h1>
          <p className="text-3xl md:text-4xl font-bold text-blue-600">O Uivador da Lua!</p>
        </div>

        <div className="text-center">
          <img
            src="/cartoon-wolf-howling.png"
            alt="Lobo uivando para a lua"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-gray-300"
            width={600}
            height={400}
          />
        </div>

        <div className="text-center">
          <SoundButton animalSound="AUUUUU" animalName="Lobo" />
        </div>

        <Card className="bg-gradient-to-br from-gray-100 to-blue-100 border-4 border-gray-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-gray-700 text-center">Vamos conhecer o Lobo!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Matilha</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Os lobos vivem em grupos chamados matilhas, como uma grande família!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Uivo</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Eles uivam para se comunicar com outros lobos que estão longe!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Corredor</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Os lobos podem correr muito rápido, até 65 quilômetros por hora!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-gray-200">
                  <h3 className="text-2xl font-bold font-serif text-gray-700 mb-3">Ancestral</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    O lobo é o ancestral dos nossos cachorrinhos de estimação!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/urso">
              <Button className="playful-button bg-amber-600 hover:bg-amber-700 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-amber-400">
                <span className="text-2xl mr-2">🐻</span>
                Urso
              </Button>
            </Link>
            <Link href="/raposa">
              <Button className="playful-button bg-red-500 hover:bg-red-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-red-300">
                <span className="text-2xl mr-2">🦊</span>
                Raposa
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

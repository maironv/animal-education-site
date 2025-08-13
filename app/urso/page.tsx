import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SoundButton from "@/components/sound-button"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

export default function UrsoPage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-7xl md:text-9xl font-black font-serif text-amber-700 drop-shadow-lg">URSO</h1>
          <p className="text-3xl md:text-4xl font-bold text-orange-600">O Gigante Peludo!</p>
        </div>

        <div className="text-center">
          <img
            src="/urso-fofo-mel.png"
            alt="Urso na floresta"
            className="mx-auto rounded-3xl shadow-2xl border-8 border-amber-300"
            width={600}
            height={400}
          />
        </div>

        <div className="text-center">
          <SoundButton animalSound="GROOOWL" animalName="Urso" />
        </div>

        <Card className="bg-gradient-to-br from-amber-100 to-orange-100 border-4 border-amber-300 rounded-3xl shadow-lg">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-4xl font-bold font-serif text-amber-700 text-center">Vamos conhecer o Urso!</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-amber-200">
                  <h3 className="text-2xl font-bold font-serif text-amber-700 mb-3">Hibernação</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    No inverno, o urso dorme por meses numa caverna quentinha!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-amber-200">
                  <h3 className="text-2xl font-bold font-serif text-amber-700 mb-3">Mel delicioso</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Os ursos adoram mel e são muito espertos para encontrar colmeias!
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 rounded-2xl p-6 border-4 border-amber-200">
                  <h3 className="text-2xl font-bold font-serif text-amber-700 mb-3">Pescador</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Alguns ursos são excelentes pescadores e pegam salmão nos rios!
                  </p>
                </div>

                <div className="bg-white/80 rounded-2xl p-6 border-4 border-amber-200">
                  <h3 className="text-2xl font-bold font-serif text-amber-700 mb-3">Família</h3>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    A mamãe ursa cuida dos filhotes com muito carinho e proteção!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <h3 className="text-3xl font-bold font-serif text-green-600">Conheça outros animais:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/tigre">
              <Button className="playful-button bg-orange-500 hover:bg-orange-600 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-orange-300">
                <span className="text-2xl mr-2">🐅</span>
                Tigre
              </Button>
            </Link>
            <Link href="/lobo">
              <Button className="playful-button bg-gray-600 hover:bg-gray-700 text-white text-xl font-bold font-serif px-6 py-4 rounded-2xl border-4 border-gray-400">
                <span className="text-2xl mr-2">🐺</span>
                Lobo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

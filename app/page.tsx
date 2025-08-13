import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import InteractiveAnimalCard from "@/components/interactive-animal-card"
import FloatingElements from "@/components/floating-elements"
import Link from "next/link"

const featuredAnimals = [
  {
    name: "Leão",
    path: "/leao",
    emoji: "🦁",
    description: "O rei da selva!",
    color: "bg-yellow-400",
    funFact: "O rugido do leão pode ser ouvido a 8 km de distância!",
  },
  {
    name: "Elefante",
    path: "/elefante",
    emoji: "🐘",
    description: "O maior animal terrestre!",
    color: "bg-gray-400",
    funFact: "Os elefantes nunca esquecem dos seus amigos!",
  },
  {
    name: "Tigre",
    path: "/tigre",
    emoji: "🐅",
    description: "O felino listrado!",
    color: "bg-orange-400",
    funFact: "Cada tigre tem listras únicas como impressões digitais!",
  },
  {
    name: "Pinguim",
    path: "/pinguim",
    emoji: "🐧",
    description: "Nadador do gelo!",
    color: "bg-blue-400",
    funFact: "Pinguins podem mergulhar até 500 metros de profundidade!",
  },
  {
    name: "Gato",
    path: "/gato",
    emoji: "🐱",
    description: "O amigo carinhoso!",
    color: "bg-gray-300",
    funFact: "Gatos ronronam quando estão felizes!",
  },
  {
    name: "Cachorro",
    path: "/cachorro",
    emoji: "🐶",
    description: "O melhor amigo!",
    color: "bg-amber-400",
    funFact: "Cachorros têm olfato mil vezes melhor que o nosso!",
  },
  {
    name: "Polvo",
    path: "/polvo",
    emoji: "🐙",
    description: "O mágico do mar!",
    color: "bg-purple-400",
    funFact: "O polvo pode mudar de cor para se camuflar!",
  },
  {
    name: "Borboleta",
    path: "/borboleta",
    emoji: "🦋",
    description: "A bailarina das flores!",
    color: "bg-pink-400",
    funFact: "Borboletas provam com os pés!",
  },
]

const allAnimals = [
  { name: "Girafa", path: "/girafa", emoji: "🦒", color: "bg-orange-300" },
  { name: "Macaco", path: "/macaco", emoji: "🐵", color: "bg-green-400" },
  { name: "Urso", path: "/urso", emoji: "🐻", color: "bg-amber-600" },
  { name: "Lobo", path: "/lobo", emoji: "🐺", color: "bg-gray-600" },
  { name: "Raposa", path: "/raposa", emoji: "🦊", color: "bg-red-400" },
  { name: "Coelho", path: "/coelho", emoji: "🐰", color: "bg-pink-300" },
  { name: "Cavalo", path: "/cavalo", emoji: "🐴", color: "bg-amber-700" },
  { name: "Vaca", path: "/vaca", emoji: "🐄", color: "bg-pink-500" },
  { name: "Porco", path: "/porco", emoji: "🐷", color: "bg-pink-400" },
  { name: "Galinha", path: "/galinha", emoji: "🐔", color: "bg-yellow-400" },
  { name: "Pato", path: "/pato", emoji: "🦆", color: "bg-blue-400" },
  { name: "Peixe", path: "/peixe", emoji: "🐟", color: "bg-cyan-400" },
  { name: "Tubarão", path: "/tubarao", emoji: "🦈", color: "bg-gray-500" },
]

export default function HomePage() {
  return (
    <PageLayout>
      <FloatingElements />
      <div className="text-center space-y-6 sm:space-y-8">
        {/* Título Principal - responsivo */}
        <div className="space-y-2 sm:space-y-4">
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black font-serif text-red-600 drop-shadow-lg animate-pulse px-2">
            Descubra o Mundo dos Animais!
          </h1>
          <p className="text-lg sm:text-2xl md:text-3xl font-semibold text-gray-700 max-w-4xl mx-auto leading-relaxed px-4">
            Vamos aprender sobre nossos amigos animais de forma divertida e colorida!
          </p>
        </div>

        {/* Imagem Principal - responsiva */}
        <div className="relative group px-4">
          <img
            src="/cartoon-jungle-fun.png"
            alt="Animais felizes na selva"
            className="mx-auto rounded-2xl sm:rounded-3xl shadow-2xl border-4 sm:border-8 border-white transition-transform duration-300 group-hover:scale-105 max-w-full h-auto"
            width={600}
            height={400}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Botão de Chamada para Ação - responsivo */}
        <div className="px-4">
          <Button
            size="lg"
            className="playful-button bg-blue-500 hover:bg-blue-600 text-white text-lg sm:text-2xl font-bold font-serif px-6 sm:px-12 py-4 sm:py-6 rounded-2xl sm:rounded-3xl border-4 border-blue-300 shadow-lg transform hover:scale-110 transition-all duration-300"
          >
            <span className="text-2xl sm:text-3xl mr-2 sm:mr-3 animate-bounce">🎉</span>
            Vamos Aprender Juntos!
          </Button>
        </div>

        {/* Animais em Destaque - grid responsivo */}
        <div className="space-y-4 sm:space-y-6 px-2 sm:px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-orange-600">
            Conheça Nossos Amigos Animais
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 max-w-7xl mx-auto">
            {featuredAnimals.map((animal) => (
              <InteractiveAnimalCard key={animal.path} {...animal} />
            ))}
          </div>
        </div>

        {/* Seção de Incentivo - responsiva */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto border-4 border-pink-200 shadow-lg hover:shadow-2xl transition-shadow duration-300 mx-4">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-pink-600 mb-4">
            Por que aprender sobre animais?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center">
            <div className="space-y-2 group cursor-pointer">
              <div className="text-3xl sm:text-4xl group-hover:scale-125 transition-transform duration-300">🧠</div>
              <p className="text-base sm:text-lg font-semibold text-gray-700">Desenvolve a curiosidade</p>
            </div>
            <div className="space-y-2 group cursor-pointer">
              <div className="text-3xl sm:text-4xl group-hover:scale-125 transition-transform duration-300">❤️</div>
              <p className="text-base sm:text-lg font-semibold text-gray-700">Ensina sobre cuidado</p>
            </div>
            <div className="space-y-2 group cursor-pointer">
              <div className="text-3xl sm:text-4xl group-hover:scale-125 transition-transform duration-300">🌍</div>
              <p className="text-base sm:text-lg font-semibold text-gray-700">Conecta com a natureza</p>
            </div>
          </div>
        </div>

        <div className="space-y-4 px-4">
          <h3 className="text-2xl sm:text-3xl font-bold font-serif text-green-600">Descubra Mais Animais:</h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 sm:gap-3 max-w-6xl mx-auto">
            {allAnimals.map((animal) => (
              <Link key={animal.path} href={animal.path}>
                <Button
                  className={`playful-button w-full ${animal.color} hover:scale-110 text-white text-sm font-bold font-serif px-2 py-3 rounded-2xl border-4 border-white/30 transform transition-all duration-300 shadow-lg`}
                >
                  <span className="text-2xl block">{animal.emoji}</span>
                  <span className="text-xs block mt-1">{animal.name}</span>
                </Button>
              </Link>
            ))}
          </div>
        </div>

        {/* Contador de Animais */}
        <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl p-6 max-w-2xl mx-auto border-4 border-green-200 mx-4">
          <h4 className="text-xl sm:text-2xl font-bold font-serif text-green-700 mb-2">🎯 Missão Completa!</h4>
          <p className="text-lg text-gray-700">
            Agora temos <span className="font-bold text-green-600 text-2xl">21 animais</span> para você descobrir!
          </p>
          <p className="text-sm text-gray-600 mt-2">
            Cada um com suas próprias curiosidades e características especiais!
          </p>
        </div>
      </div>
    </PageLayout>
  )
}

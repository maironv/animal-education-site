export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-sky-100 via-pink-50 to-yellow-50">
      <div className="text-center space-y-6">
        <div className="relative">
          <div className="w-20 h-20 border-8 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl animate-bounce">🐾</span>
          </div>
        </div>
        <p className="text-2xl font-bold font-serif text-orange-600">Carregando os animais...</p>
      </div>
    </div>
  )
}

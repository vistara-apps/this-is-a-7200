import { Sparkles } from 'lucide-react'

function Header() {
  return (
    <header className="w-full px-6 py-6 sm:py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-3">
          <div className="p-2 bg-accent rounded-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl font-semibold text-white">
              QuoteSpark
            </h1>
            <p className="text-sm sm:text-base text-gray-300 mt-1">
              Ignite your day with wisdom
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
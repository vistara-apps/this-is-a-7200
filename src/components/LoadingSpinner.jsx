import { Loader2 } from 'lucide-react'

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="bg-surface rounded-lg p-8 shadow-card border border-gray-700/50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-accent animate-spin" />
          <p className="text-gray-300 text-base">Loading inspiration...</p>
        </div>
      </div>
    </div>
  )
}

export default LoadingSpinner
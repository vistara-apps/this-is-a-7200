import { AlertCircle, RefreshCw } from 'lucide-react'
import Button from './Button'

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="bg-surface rounded-lg p-8 shadow-card border border-red-500/20">
        <div className="flex flex-col items-center gap-4 text-center">
          <AlertCircle className="w-8 h-8 text-red-400" />
          <div>
            <h3 className="text-lg font-medium text-white mb-2">Oops!</h3>
            <p className="text-gray-300 text-base mb-4">{message}</p>
          </div>
          <Button onClick={onRetry} variant="primary">
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ErrorMessage
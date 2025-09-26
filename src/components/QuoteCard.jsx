import { RefreshCw, Twitter } from 'lucide-react'
import Button from './Button'

function QuoteCard({ quote, onNewQuote, onShare, loading }) {
  return (
    <div className="animate-slide-up">
      <div className="bg-surface rounded-lg p-6 sm:p-8 shadow-card border border-gray-700/50">
        <div className="text-center mb-8">
          <blockquote className="text-lg sm:text-xl md:text-2xl leading-7 sm:leading-8 text-white mb-4 italic">
            "{quote.content}"
          </blockquote>
          <cite className="text-base sm:text-lg text-gray-300 font-medium">
            — {quote.author}
          </cite>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={onNewQuote}
            disabled={loading}
            variant="primary"
            className="flex-1 sm:flex-initial"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Spark New Quote
          </Button>
          
          <Button
            onClick={onShare}
            variant="secondary"
            className="flex-1 sm:flex-initial"
          >
            <Twitter className="w-4 h-4 mr-2" />
            Share on Twitter
          </Button>
        </div>
      </div>
    </div>
  )
}

export default QuoteCard
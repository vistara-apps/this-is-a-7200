import { useState, useEffect } from 'react'
import QuoteCard from './components/QuoteCard'
import Header from './components/Header'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'

function App() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchQuote = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch('https://api.quotable.io/random')
      if (!response.ok) {
        throw new Error('Failed to fetch quote')
      }
      const data = await response.json()
      setQuote(data)
    } catch (err) {
      setError('Failed to load quote. Please try again.')
      console.error('Error fetching quote:', err)
    } finally {
      setLoading(false)
    }
  }

  // Fetch initial quote on component mount
  useEffect(() => {
    fetchQuote()
  }, [])

  const handleNewQuote = () => {
    fetchQuote()
  }

  const handleShare = () => {
    if (!quote) return
    
    const tweetText = `"${quote.content}" - ${quote.author} #QuoteSpark #Inspiration`
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`
    window.open(twitterUrl, '_blank', 'width=550,height=420')
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Header />
      
      <main className="flex-1 flex items-center justify-center px-6 py-8 sm:py-12">
        <div className="w-full max-w-2xl mx-auto">
          {loading && <LoadingSpinner />}
          
          {error && (
            <ErrorMessage 
              message={error} 
              onRetry={handleNewQuote}
            />
          )}
          
          {quote && !loading && !error && (
            <QuoteCard
              quote={quote}
              onNewQuote={handleNewQuote}
              onShare={handleShare}
              loading={loading}
            />
          )}
        </div>
      </main>
      
      <footer className="text-center py-6 text-gray-400 text-sm">
        <p>Powered by <a href="https://quotable.io" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Quotable API</a></p>
      </footer>
    </div>
  )
}

export default App
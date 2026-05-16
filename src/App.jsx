import { useState, useRef } from 'react'
import wordsData from './data/words.json'
import WordList from './components/WordList'
import WordDetail from './components/WordDetail'

export default function App() {
  const [selectedWord, setSelectedWord] = useState(null)
  const [view, setView] = useState('list')
  const scrollRef = useRef(0)

  function handleWordClick(word) {
    scrollRef.current = window.scrollY
    setSelectedWord(word)
    setView('detail')
    window.scrollTo(0, 0)
  }

  function handleBack() {
    setView('list')
    setSelectedWord(null)
    requestAnimationFrame(() => window.scrollTo(0, scrollRef.current))
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-lg min-h-screen flex flex-col border-x border-gray-100">
        {view === 'list' ? (
          <WordList words={wordsData.words} onWordClick={handleWordClick} />
        ) : (
          <WordDetail word={selectedWord} onBack={handleBack} />
        )}
      </div>
    </div>
  )
}

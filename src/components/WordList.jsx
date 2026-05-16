import WordCard from './WordCard'

export default function WordList({ words, onWordClick }) {
  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3">
        <h1 className="text-xl font-bold text-gray-900">词汇表</h1>
        <p className="text-xs text-gray-400 mt-0.5">{words.length} 个单词</p>
      </header>
      <main className="flex-1 overflow-y-auto">
        {words.map((word) => (
          <WordCard
            key={word.id}
            word={word}
            onClick={() => onWordClick(word)}
          />
        ))}
      </main>
    </div>
  )
}

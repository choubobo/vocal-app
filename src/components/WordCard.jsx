import { getLevelColor, getFirstDefinition } from '../utils/helpers'

export default function WordCard({ word, onClick }) {
  const firstDef = getFirstDefinition(word)
  const levelColor = getLevelColor(word.level)

  return (
    <article
      onClick={onClick}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      className="flex items-start justify-between px-4 py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 active:bg-gray-100 transition-colors focus:outline-none focus:bg-blue-50"
    >
      <div className="flex-1 min-w-0 mr-3">
        <p className="text-lg font-bold text-gray-900 leading-tight">{word.word}</p>
        {firstDef && (
          <p className="text-sm text-gray-500 mt-0.5 truncate">
            <span className="text-gray-400 mr-1">{firstDef.pos}</span>
            {firstDef.meaning}
          </p>
        )}
      </div>
      <span className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full mt-1 ${levelColor}`}>
        {word.level}
      </span>
    </article>
  )
}

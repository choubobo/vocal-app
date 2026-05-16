import AudioButton from './AudioButton'
import { getLevelColor, DEFINITION_GROUPS } from '../utils/helpers'

export default function WordDetail({ word, onBack }) {
  const levelColor = getLevelColor(word.level)
  const nonEmptyGroups = DEFINITION_GROUPS.filter(
    (g) => word.definitions[g.key]?.length > 0
  )

  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3">
        <button
          onClick={onBack}
          className="flex items-center text-blue-500 hover:text-blue-700 transition-colors focus:outline-none focus:underline"
          aria-label="返回词汇列表"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {/* Word + Audio */}
        <section className="flex items-center gap-3">
          <h2 className="text-4xl font-bold text-gray-900">{word.word}</h2>
          <AudioButton text={word.word} />
        </section>

        {/* Phonetics */}
        <section className="space-y-1">
          <p className="font-mono text-sm text-gray-600">
            <span className="text-gray-400 mr-2">英</span>{word.phonetic.uk}
          </p>
          <p className="font-mono text-sm text-gray-600">
            <span className="text-gray-400 mr-2">美</span>{word.phonetic.us}
          </p>
        </section>

        {/* Level + Vowel Pattern */}
        <section className="flex flex-wrap gap-2">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${levelColor}`}>
            {word.level}
          </span>
          {word.vowelPattern && (
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">
              元音组合：{word.vowelPattern}
            </span>
          )}
        </section>

        {/* Word Root */}
        {word.wordRoot && (
          <section className="bg-amber-50 border border-amber-100 rounded-xl p-4">
            <p className="text-xs font-semibold text-amber-700 mb-1">词筋记忆</p>
            <p className="text-sm text-amber-900 leading-relaxed">{word.wordRoot}</p>
          </section>
        )}

        {/* Definitions */}
        {nonEmptyGroups.length > 0 && (
          <section className="space-y-4">
            {nonEmptyGroups.map((group) => (
              <div key={group.key}>
                <p className="text-xs font-semibold text-gray-400 mb-2">{group.label}</p>
                <ul className="space-y-1.5">
                  {word.definitions[group.key].map((def, i) => (
                    <li key={i} className="flex gap-2 text-sm text-gray-800">
                      <span className="shrink-0 text-gray-400 font-medium">{def.pos}</span>
                      <span>{def.meaning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  )
}

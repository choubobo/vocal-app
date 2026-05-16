export function getFirstDefinition(word) {
  const { junior, senior } = word.definitions
  const defs = junior.length ? junior : senior
  return defs[0] || null
}

export function getLevelColor(level) {
  if (level.includes('初中')) return 'bg-green-100 text-green-800'
  if (level.includes('高中')) return 'bg-orange-100 text-orange-800'
  if (level.includes('四级')) return 'bg-blue-100 text-blue-800'
  if (level.includes('六级')) return 'bg-indigo-100 text-indigo-800'
  if (level.includes('托福') || level.includes('雅思')) return 'bg-purple-100 text-purple-800'
  if (level.includes('GRE') || level.includes('考研')) return 'bg-red-100 text-red-800'
  return 'bg-gray-100 text-gray-700'
}

export const DEFINITION_GROUPS = [
  { key: 'junior', label: '【初中】' },
  { key: 'senior', label: '【高中】' },
  { key: 'cet4', label: '【四级】' },
  { key: 'cet6', label: '【六级】' },
  { key: 'toefl', label: '【托福】' },
  { key: 'gre', label: '【GRE】' },
]

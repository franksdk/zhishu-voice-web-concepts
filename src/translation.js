import zh from './zh-CN.json' with { type: 'json' }

const normalize = value => value.replace(/\s+/g, ' ').trim()
const dictionary = new Map(Object.entries(zh).map(([key, value]) => [normalize(key), value]))
const phrases = [...dictionary].filter(([key]) => key.length > 2).sort((a, b) => b[0].length - a[0].length)

export function translateText(value, locale) {
  if (Array.isArray(value)) return value.map(item => translateText(item, locale))
  if (locale !== 'zh-CN' || typeof value !== 'string') return value
  if (!/[A-Za-z]/.test(value)) return value
  const key = normalize(value)
  if (dictionary.has(key)) return value.replace(value.trim(), dictionary.get(key))
  // Composed accessibility labels contain a translated title and its context.
  let result = value
  for (const [source, translated] of phrases) {
    result = result.replaceAll(source, translated)
  }
  return result.replace(/\s+to\s+/g, ' → ')
}


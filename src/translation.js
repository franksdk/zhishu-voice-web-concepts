import zh from './zh-CN.json' with { type: 'json' }
import es from './es.json' with { type: 'json' }
import fr from './fr.json' with { type: 'json' }
import de from './de.json' with { type: 'json' }
import ja from './ja.json' with { type: 'json' }

const normalize = value => value.replace(/\s+/g, ' ').trim()

function buildDictionary(source) {
  const dictionary = new Map(Object.entries(source).map(([key, value]) => [normalize(key), value]))
  const phrases = [...dictionary].filter(([key]) => key.length > 2).sort((a, b) => b[0].length - a[0].length)
  return { dictionary, phrases }
}

const dictionaries = {
  'zh-CN': buildDictionary(zh),
  es: buildDictionary(es),
  fr: buildDictionary(fr),
  de: buildDictionary(de),
  ja: buildDictionary(ja)
}

export function translateText(value, locale) {
  if (Array.isArray(value)) return value.map(item => translateText(item, locale))
  const entry = dictionaries[locale]
  if (!entry || typeof value !== 'string') return value
  if (!/[A-Za-z]/.test(value)) return value
  const { dictionary, phrases } = entry
  const key = normalize(value)
  if (dictionary.has(key)) return value.replace(value.trim(), dictionary.get(key))
  // Composed accessibility labels contain a translated title and its context.
  let result = value
  for (const [source, translated] of phrases) {
    result = result.replaceAll(source, translated)
  }
  return result.replace(/\s+to\s+/g, ' → ')
}

import { createContext, useContext } from 'react'
import { translateText } from './translation'

export const LanguageContext = createContext('en')

export function useLocaleText() {
  const locale = useContext(LanguageContext)
  return value => translateText(value, locale)
}

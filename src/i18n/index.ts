import en from './en'
import ro from './ro'
import type { I18nData, Lang } from '../types'

export function t(lang: Lang): I18nData {
  return lang === 'ro' ? ro : en
}

export { en, ro }

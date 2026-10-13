import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as content from '../src/product-content.js'
import { translateText } from '../src/translation.js'

function strings(value, field) {
  if (field === 'key') return []
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(item => strings(item))
  return Object.entries(value).flatMap(([key, item]) => strings(item, key))
}

test('all product, workflow, scenario and deployment data has Chinese copy', () => {
  for (const [section, data] of Object.entries(content)) {
    for (const text of strings(data)) {
      const translated = translateText(text, 'zh-CN')
      assert.ok(/[\u3400-\u9fff]/u.test(translated) || ['API', 'SaaS'].includes(text), `${section}: ${text}`)
    }
  }
})

test('English and other existing locales preserve original content', () => {
  for (const data of Object.values(content)) {
    for (const text of strings(data)) {
      for (const locale of ['en', 'es', 'fr', 'de', 'ja']) assert.equal(translateText(text, locale), text)
    }
  }
})

test('composed audio and diagram labels also translate', () => {
  assert.equal(translateText('Audio sample not included: Outbound introduction', 'zh-CN'), '未包含音频样例： 外呼开场')
  assert.equal(translateText('API: Your product to Voice API', 'zh-CN'), 'API: 你的产品 → 语音 API')
  assert.equal(translateText('Start with the job,\nnot the technology.', 'zh-CN'), '从业务任务出发，选择合适的产品。')
})

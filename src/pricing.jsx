import React, { useContext, useState } from 'react'
import { LanguageContext, useLocaleText } from './i18n'
import { AI_RATE, COUNTRIES, COMPARISON, allInRate, monthlyTotal } from './pricing-config'
import { FAQ_ITEMS } from './faq-data'

// Pricing + calculator + proof wall + FAQ (batch 1, 2026-12-13).
// Public numbers only: AI $0.03/min, BD line $0.02/min, other markets
// "on request" until list prices are published (pricing-config.js).

// Rates carry up to 3 decimals (VN all-in $0.075) - never round to 2.
const money = (v) => `$${Number(v.toFixed(3))}`

export function PricingSection() {
  const t = useLocaleText()
  const [code, setCode] = useState('BD')
  const [minutes, setMinutes] = useState(10000)
  const country = COUNTRIES.find(c => c.code === code) || COUNTRIES[0]
  const rate = allInRate(country)
  const total = monthlyTotal(country, minutes)

  return (
    <section className="v4-pricing" id="pricing">
      <header>
        <span>{t('PRICING · NO SURPRISES')}</span>
        <h2>{t('Public pricing. Lines included.')}</h2>
        <p>{t('AI time is $0.03 per minute. Telephony is priced per market on top — pick your country and volume to see the all-in rate before you talk to anyone.')}</p>
      </header>

      <div className="pricing-calc">
        <div className="pricing-controls">
          <label>
            <span>{t('Country')}</span>
            <select value={code} onChange={e => setCode(e.target.value)}>
              {COUNTRIES.map(c => <option key={c.code} value={c.code}>{t(c.name)}</option>)}
            </select>
          </label>
          <label>
            <span>{t('Minutes per month')}</span>
            <input type="range" min="1000" max="200000" step="1000" value={minutes}
              onChange={e => setMinutes(Number(e.target.value))} />
            <input type="number" min="0" step="1000" value={minutes}
              onChange={e => setMinutes(Math.max(0, Number(e.target.value) || 0))} />
          </label>
        </div>
        <div className="pricing-result">
          <div><span>{t('AI rate')}</span><strong>{money(AI_RATE)}{t('/min')}</strong></div>
          <div>
            <span>{t('Line rate')}</span>
            <strong>{country.lineRate != null ? `${money(country.lineRate)}${t('/min')}` : t('On request')}</strong>
          </div>
          {rate != null ? (
            <>
              <div className="pricing-allin"><span>{t('All-in rate')}</span><strong>{money(rate)}{t('/min')}</strong></div>
              <div className="pricing-total">
                <span>{t('Estimated monthly total')}</span>
                <strong>{`$${total.toLocaleString('en-US', { maximumFractionDigits: 0 })}`}</strong>
                <small>{`${minutes.toLocaleString('en-US')} ${t('minutes')} × ${money(rate)}`}</small>
              </div>
            </>
          ) : (
            <div className="pricing-onrequest">
              <strong>{t('Line pricing on request')}</strong>
              <p>{t('Lines are pre-connected in this market; the public list price is being finalized. Ask us and we will quote the all-in rate for your volume.')}</p>
              <a href="https://t.me/frankskd" target="_blank" rel="noreferrer">{t('Ask on Telegram')}</a>
            </div>
          )}
        </div>
      </div>

      <p className="pricing-compare">
        {t('For comparison: Retell typical all-in pricing runs $0.105–$0.125 per minute, and emerging-market lines are not included.')}
        <small>{t(COMPARISON.note)}</small>
      </p>
      <p className="pricing-note">{t('Managed campaigns and private deployment are quoted per scope.')}</p>

      <div className="proof-wall" aria-label={t('Voxcall in numbers')}>
        <div><strong>5</strong><span>{t('countries with pre-connected lines')}</span></div>
        <div><strong>7</strong><span>{t('production languages (30 supported)')}</span></div>
        <div><strong>10–20</strong><span>{t('turns per real conversation')}</span></div>
        <div><strong>{t('Live')}</strong><span>{t('demo on this page — no sign-up')}</span></div>
        <div><strong>$0.03</strong><span>{t('per AI minute, public pricing')}</span></div>
      </div>
    </section>
  )
}

export function FaqSection() {
  const t = useLocaleText()
  const locale = useContext(LanguageContext)
  const suffix = { 'zh-CN': 'Zh', es: 'Es', fr: 'Fr', de: 'De', ja: 'Ja' }[locale] || ''
  return (
    <section className="v4-faq" id="faq">
      <header>
        <span>{t('QUESTIONS, ANSWERED')}</span>
        <h2>{t('Before you ask us.')}</h2>
        <p>
          {t('Pricing detail is in the')} <a href="#pricing">{t('calculator above')}</a>{t('; quality you can judge in the')} <a href="#live-demo">{t('live demo')}</a>{t('. Anything else, message us.')}
        </p>
      </header>
      <div className="faq-list">
        {FAQ_ITEMS.map(item => (
          <details key={item.q}>
            <summary>{item['q' + suffix] || item.q}</summary>
            <p>{item['a' + suffix] || item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

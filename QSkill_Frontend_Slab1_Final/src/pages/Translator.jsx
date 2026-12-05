import { useState } from 'react'
import { translatorConfig } from '../config'

const languages = [
  ['Hindi', 'hi'], ['Gujarati', 'gu'], ['Spanish', 'es'], ['French', 'fr'],
  ['German', 'de'], ['Japanese', 'ja']
]

export default function Translator() {
  const [text, setText] = useState('')
  const [target, setTarget] = useState('hi')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')

  async function translate() {
    if (!text.trim()) return setStatus('Please enter English text first.')
    setLoading(true); setStatus('')
    try {
      if (!translatorConfig.key || translatorConfig.url.includes('example-provider')) {
        setResult(`[Demo mode] Configure your RapidAPI provider in .env to translate: "${text}"`)
        setStatus('RapidAPI key/endpoint not configured.')
        return
      }
      const response = await fetch(translatorConfig.url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-RapidAPI-Key': translatorConfig.key,
          'X-RapidAPI-Host': translatorConfig.host
        },
        body: JSON.stringify({ text, source: 'en', target })
      })
      if (!response.ok) throw new Error('RapidAPI request failed')
      const data = await response.json()
      setResult(data.translatedText || data.translation || JSON.stringify(data))
    } catch (error) {
      setStatus('Could not reach the configured RapidAPI provider. Check your endpoint and key.')
      setResult('')
    } finally { setLoading(false) }
  }

  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold">English Text Translator</h1>
      <p className="mt-2 text-slate-600">RapidAPI-ready translation application.</p>
      <div className="mt-7 rounded-2xl bg-white p-6 shadow-md">
        <textarea value={text} onChange={e=>setText(e.target.value)} rows="6"
          placeholder="Type English text here..." className="w-full rounded-xl border p-4 outline-none focus:ring-2 focus:ring-indigo-500"/>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <select value={target} onChange={e=>setTarget(e.target.value)} className="rounded-xl border px-4 py-3">
            {languages.map(([name, code]) => <option key={code} value={code}>{name}</option>)}
          </select>
          <button onClick={translate} disabled={loading}
            className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
            {loading ? 'Translating...' : 'Translate'}
          </button>
        </div>
        {status && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">{status}</p>}
        <div className="mt-5 rounded-xl bg-slate-50 p-5">
          <p className="text-sm font-semibold text-slate-500">Translation</p>
          <p className="mt-2 min-h-12 whitespace-pre-wrap">{result || 'Your translated text will appear here.'}</p>
        </div>
      </div>
    </section>
  )
}

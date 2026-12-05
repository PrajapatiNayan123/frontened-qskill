import { useCallback, useEffect, useState } from 'react'

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
const makeString = (length) => Array.from({length}, () => chars[Math.floor(Math.random()*chars.length)]).join('')

export default function RandomString() {
  const [length, setLength] = useState(12)
  const [value, setValue] = useState('')

  const generate = useCallback(() => setValue(makeString(length)), [length])

  useEffect(() => { generate() }, [generate])

  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">Random String Generator</h1>
      <p className="mt-2 text-slate-600">Uses useState, useCallback and useEffect as requested.</p>
      <div className="mt-7 rounded-2xl bg-white p-6 shadow-md">
        <label className="font-semibold">Length: {length}</label>
        <input type="range" min="4" max="40" value={length} onChange={e=>setLength(Number(e.target.value))}
          className="mt-4 w-full"/>
        <div className="mt-6 break-all rounded-xl bg-slate-900 p-5 text-lg font-mono text-white">{value}</div>
        <button onClick={generate} className="mt-5 w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700">
          Generate New String
        </button>
      </div>
    </section>
  )
}

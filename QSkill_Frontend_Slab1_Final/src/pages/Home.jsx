export default function Home() {
  return (
    <section className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-10 text-white shadow-xl">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-indigo-100">QSkill Internship</p>
      <h1 className="text-4xl font-extrabold md:text-5xl">Front-End Development — Slab 1</h1>
      <p className="mt-4 max-w-2xl text-indigo-100">
        React + Tailwind applications demonstrating a translator, random string generator,
        React hooks, and client-side routing with react-router-dom.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {['Text Translator', 'Random String Generator', 'Client-side Routing'].map(x =>
          <div key={x} className="rounded-2xl bg-white/10 p-5 backdrop-blur">
            <h2 className="font-bold">{x}</h2>
            <p className="mt-2 text-sm text-indigo-100">Open the navigation above to try it.</p>
          </div>
        )}
      </div>
    </section>
  )
}

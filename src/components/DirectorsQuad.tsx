const directors = [
  { role: 'Managing Director', names: ['ER Md Basit Perwaiz'] },
  { role: 'Finance & Administration Director', names: ['Shivam'] },
  { role: 'Business Development Director', names: ['Piyush Singh'] },
  { role: 'Technology & Operations Directors', names: ['MD Rameez Ahmad', 'Arnab Sarkar', 'Heba Ramadan'] }
];

export function DirectorsQuad() {
  return (
    <section
      id="directors"
      aria-labelledby="directors-heading"
      className="scroll-mt-24 border-b border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="directors-heading" className="mb-8 font-heading text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
          Board of Directors
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {directors.map(({ role, names }) => (
            <li key={role} className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-heading text-lg font-bold text-[#0A192F]">{role}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                {names.map((name) => <li key={name}>{name}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

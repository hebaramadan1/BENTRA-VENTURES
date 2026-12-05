const directors = [
  { name: 'ER Md Basit Perwaiz', role: 'Managing Director', initials: 'BP' },
  { name: 'Shivam', role: 'Finance & Administration Director', initials: 'S' },
  { name: 'Piyush Singh', role: 'Business Development Director', initials: 'PS' },
  { name: 'MD Rameez Ahmad', role: 'Technology & Operations Director', initials: 'RA' }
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
          {directors.map(({ name, role, initials }) => (
            <li key={role} className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <span aria-hidden="true" className="mb-5 grid size-12 place-items-center rounded-xl bg-[#0A192F] font-semibold text-white">
                {initials}
              </span>
              <h3 className="font-heading text-lg font-bold text-[#0A192F]">{name}</h3>
              <p className="mt-1 text-sm text-slate-600">{role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

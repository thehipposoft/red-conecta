const industries = [
  { icon: '⚡', label: 'Electricistas' },
  { icon: '🔧', label: 'Plomeros y gasistas' },
  { icon: '🏗️', label: 'Construcción' },
  { icon: '🏥', label: 'Enfermeros y cuidadores' },
  { icon: '🧘', label: 'Instructores y profesores' },
  { icon: '✚', label: 'Y muchos más' },
]

export default function Industries() {
  return (
    <section className="section-padding bg-neutral-surface">
      <div className="content-width">
        {/* Header */}
        <div className="text-center mb-10 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-text opacity-50">
            Rubros
          </p>
          <h2 className="text-3xl font-bold text-brand-dark">
            Para cualquier oficio o servicio
          </h2>
          <p className="text-base text-neutral-text opacity-60 max-w-md mx-auto">
            Cada rubro tiene su propio perfil. Mostrás lo que realmente importa para tu trabajo.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {industries.map((industry) => (
            <div
              key={industry.label}
              className="bg-neutral-bg rounded-card p-5 text-center cursor-pointer group border-2 border-transparent hover:border-brand-primary hover:shadow-card transition-all"
            >
              <div className="text-3xl mb-3 leading-none">{industry.icon}</div>
              <p className="text-xs font-semibold text-brand-dark leading-snug group-hover:text-brand-primary transition-colors">
                {industry.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

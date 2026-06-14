const steps = [
  {
    number: '01',
    title: 'Registrate',
    description: 'Con tu cuenta de Google o tu email. Sin formularios largos ni contraseñas que olvidar.',
  },
  {
    number: '02',
    title: 'Elegí tu rubro',
    description: 'Construcción, cuidados, servicios. El perfil se adapta automáticamente a lo que hacés.',
  },
  {
    number: '03',
    title: 'Compartí tu URL',
    description: 'Mandala por WhatsApp, ponela en tu bio, imprimí el QR. Tu perfil, siempre actualizado.',
  },
]

export default function HowItWorks() {
  return (
    <section className="section-padding bg-brand-light">
      <div className="content-width">
        {/* Header */}
        <div className="text-center mb-12 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-text opacity-50">
            Así funciona
          </p>
          <h2 className="text-3xl font-bold text-brand-dark">
            Tres pasos y ya tenés tu perfil
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="bg-neutral-bg rounded-card p-7 shadow-card relative overflow-hidden group hover:shadow-md transition-shadow"
            >
              {/* Connector line between cards (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 -right-3 w-6 h-px bg-neutral-surface z-10" />
              )}

              {/* Number accent */}
              <div className="text-5xl font-black text-brand-primary leading-none mb-4 select-none">
                {step.number}
              </div>

              <h3 className="text-lg font-semibold text-brand-dark mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-neutral-text opacity-70 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

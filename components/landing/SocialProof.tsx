const testimonials = [
  {
    initials: 'MG',
    name: 'María G.',
    role: 'Cuidadora de adultos mayores',
    location: 'CABA',
    quote:
      'Antes mandaba el CV por WhatsApp y nadie lo abría. Ahora mando el link y me responden el mismo día.',
  },
  {
    initials: 'DR',
    name: 'Diego R.',
    role: 'Electricista matriculado',
    location: 'Córdoba',
    quote:
      'Mi cliente me pidió el perfil antes de contratarme. Lo armé en 10 minutos desde el celu y quedé re bien parado.',
  },
  {
    initials: 'FM',
    name: 'Florencia M.',
    role: 'Profesora de yoga',
    location: 'Rosario',
    quote:
      'Lo puse en mi bio de Instagram y empecé a recibir consultas de gente que no me conocía para nada.',
  },
]

export default function SocialProof() {
  return (
    <section className="section-padding bg-neutral-bg">
      <div className="content-width">
        {/* Header */}
        <div className="text-center mb-12 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-text opacity-50">
            Testimonios
          </p>
          <h2 className="text-3xl font-bold text-brand-dark">
            Lo que dicen quienes ya tienen su perfil
          </h2>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-brand-light rounded-card p-7 space-y-4 flex flex-col"
            >
              {/* Quote */}
              <p className="text-sm text-neutral-text leading-relaxed italic flex-1">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-brand-primary border-opacity-20">
                <div className="w-9 h-9 rounded-full bg-brand-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-brand-dark text-xs font-bold">{t.initials}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-dark">{t.name}</p>
                  <p className="text-xs text-neutral-text opacity-60">
                    {t.role} · {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

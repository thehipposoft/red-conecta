import Link from 'next/link'
import PhoneMockup from './PhoneMockup'

const features = [
  'Foto, especialidad y zona de trabajo',
  'Certificados y habilitaciones',
  'Experiencia y trabajos realizados',
  'Contacto directo por WhatsApp o llamada',
]

export default function ProfilePreview() {
  return (
    <section className="section-padding bg-neutral-bg overflow-hidden">
      <div className="content-width">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">

          {/* Phone — left on desktop */}
          <div className="flex justify-center md:justify-start order-2 md:order-1">
            <PhoneMockup detailed />
          </div>

          {/* Text — right on desktop */}
          <div className="space-y-6 order-1 md:order-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-text opacity-50">
              Tu perfil
            </p>

            <h2 className="text-3xl font-bold text-brand-dark leading-snug">
              Una carta de presentación que habla por vos
            </h2>

            <p className="text-base text-neutral-text opacity-70 leading-relaxed">
              Nada de CV en Word enviado por mail y olvidado en una carpeta.
              Tu perfil vive en la web, siempre actualizado, siempre listo.
            </p>

            <ul className="space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-brand-primary flex items-center justify-center">
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="#253137"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-neutral-text">{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/registro"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark underline underline-offset-4 hover:text-brand-primary transition-colors"
            >
              Ver ejemplo de perfil
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

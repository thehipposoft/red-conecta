import Link from 'next/link'
import PhoneMockup from './PhoneMockup'

export default function Hero() {
  return (
    <section className="section-padding bg-neutral-bg overflow-hidden">
      <div className="content-width">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 items-center">

          {/* Text column */}
          <div className="space-y-6 max-w-lg">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-text opacity-50">
              Tu identidad profesional digital
            </p>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-dark leading-tight">
              Tu perfil laboral.{' '}
              <br />
              Siempre listo para{' '}
              <span className="text-brand-primary">compartir.</span>
            </h1>

            <p className="text-lg text-neutral-text opacity-70 leading-relaxed">
              Creá tu carta de presentación digital en menos de 5 minutos.
              Sin CV en PDF. Sin LinkedIn. Solo tu perfil, tu URL, tu WhatsApp.
            </p>

            <div className="space-y-2 pt-2">
              <Link
                href="/registro"
                className="inline-block bg-brand-primary text-brand-dark font-bold text-lg rounded-pill px-8 py-3 hover:brightness-95 shadow-md transition-all active:scale-95"
              >
                Crear mi perfil gratis
              </Link>
              <p className="text-xs text-neutral-text opacity-40 pl-2">
                Sin tarjeta de crédito · Listo en 5 minutos
              </p>
            </div>
          </div>

          {/* Phone mockup column */}
          <div className="flex justify-center md:justify-end">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  )
}

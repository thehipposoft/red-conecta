import Link from 'next/link'

export default function FinalCTA() {
  return (
    <section className="bg-brand-dark py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        {/* Accent line */}
        <div className="flex justify-center">
          <div className="w-12 h-1 bg-brand-primary rounded-full" />
        </div>

        <h2 className="text-4xl font-extrabold text-white leading-tight">
          Empezá hoy.{' '}
          <span className="text-brand-primary">Es gratis.</span>
        </h2>

        <p className="text-lg text-white opacity-60 leading-relaxed">
          Menos de 5 minutos. Tu perfil, tu URL, listo para compartir.
        </p>

        <Link
          href="/registro"
          className="inline-block bg-brand-primary text-brand-dark font-bold text-lg rounded-pill px-10 py-4 hover:brightness-95 shadow-lg transition-all active:scale-95 mt-4"
        >
          Crear mi perfil gratis
        </Link>

        <p className="text-xs text-white opacity-30 pt-2">
          Sin tarjeta de crédito · Sin contratos
        </p>
      </div>
    </section>
  )
}

export default function PhoneMockup({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="relative flex justify-center">
      {/* Glow behind phone */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-64 h-64 rounded-full bg-brand-primary opacity-10 blur-3xl" />
      </div>

      {/* Phone shell */}
      <div
        className="relative bg-neutral-bg rounded-[32px] shadow-phone w-[260px] overflow-hidden border border-neutral-surface"
        style={{ transform: 'rotate(2deg)' }}
      >
        {/* Status bar */}
        <div className="bg-brand-dark px-4 pt-3 pb-2 flex justify-between items-center">
          <span className="text-white text-[10px] font-medium">9:41</span>
          <div className="flex gap-1 items-center">
            <div className="w-3 h-2 border border-white rounded-sm opacity-80">
              <div className="w-2 h-full bg-white rounded-sm" />
            </div>
          </div>
        </div>

        {/* App header */}
        <div className="bg-neutral-bg px-4 py-3 flex justify-between items-center border-b border-neutral-surface">
          <span className="text-sm font-semibold text-neutral-text">Mi Perfil</span>
          <span className="text-neutral-text opacity-40 text-sm">✏️</span>
        </div>

        {/* Profile content */}
        <div className="bg-neutral-bg px-4 py-5 space-y-3">
          {/* Avatar */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -top-1 -left-1 w-16 h-16 rounded-full bg-brand-primary opacity-30 blur-sm" />
              <div className="relative w-14 h-14 rounded-full bg-neutral-surface border-[3px] border-brand-primary flex items-center justify-center text-xl font-bold text-brand-dark">
                CR
              </div>
            </div>
          </div>

          {/* Name & role */}
          <div className="text-center space-y-1">
            <p className="text-sm font-bold text-neutral-text">Carlos Rodríguez</p>
            <span className="inline-flex items-center gap-1 bg-brand-light text-brand-dark text-[10px] font-semibold rounded-pill px-2.5 py-1">
              ⚡ Electricista Matriculado
            </span>
          </div>

          {/* Location & availability */}
          <div className="text-center space-y-0.5">
            <p className="text-[10px] text-neutral-text opacity-60">📍 Salta Capital</p>
            <p className="text-[10px] text-brand-dark font-medium">✓ Disponible Inmediatamente</p>
          </div>

          {/* Divider */}
          <div className="border-t border-neutral-surface" />

          {/* Skills */}
          <div>
            <p className="text-[10px] font-semibold text-neutral-text mb-2">⚙️ Habilidades</p>
            <div className="flex flex-wrap gap-1">
              {['Instalaciones', 'Tableros', 'Matriculado', 'Domiciliarias'].map((skill) => (
                <span
                  key={skill}
                  className="bg-brand-light text-brand-dark text-[9px] font-medium rounded-pill px-2 py-0.5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Experience — only in detailed mode */}
          {detailed && (
            <>
              <div className="border-t border-neutral-surface" />
              <div>
                <p className="text-[10px] font-semibold text-neutral-text mb-2">💼 Experiencia</p>
                <div className="flex gap-2">
                  <div className="w-[3px] bg-brand-primary rounded-full flex-shrink-0 self-stretch" />
                  <div>
                    <p className="text-[10px] font-bold text-neutral-text">Electricista Principal</p>
                    <p className="text-[9px] text-neutral-text opacity-60">Constructora Mday S.A.</p>
                    <p className="text-[9px] text-neutral-text opacity-50 mt-0.5">📅 Enero 2020 – Presente</p>
                    <p className="text-[9px] text-neutral-text opacity-70 mt-1 leading-relaxed">
                      Instalación eléctrica en edificios de departamentos.
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

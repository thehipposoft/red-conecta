'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-neutral-bg border-b border-neutral-surface shadow-sm">
      <div className="content-width flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <Image
            src="/logo.png"
            alt="Red Conecta"
            width={160}
            height={36}
            className="h-9 w-auto"
            priority
          />
        </Link>

        {/* Nav actions */}
        <nav className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden sm:inline-block text-sm font-medium text-brand-dark hover:underline underline-offset-4 px-3 py-2 transition-colors"
          >
            Iniciar sesión
          </Link>
          <Link
            href="/registro"
            className="inline-block bg-brand-primary text-brand-dark font-semibold text-sm rounded-pill px-5 py-2 hover:brightness-95 transition-all shadow-sm"
          >
            Crear mi perfil
          </Link>
        </nav>
      </div>
    </header>
  )
}

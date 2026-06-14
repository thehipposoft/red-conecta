import Image from 'next/image'
import Link from 'next/link'

const links = [
  { label: 'Cómo funciona', href: '/#como-funciona' },
  { label: 'Términos', href: '/terminos' },
  { label: 'Privacidad', href: '/privacidad' },
  { label: 'Contacto', href: '/contacto' },
]

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-white/10">
      <div className="content-width px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 opacity-80 hover:opacity-100 transition-opacity">
            <Image
              src="/logo.png"
              alt="Red Conecta"
              width={140}
              height={32}
              className="h-8 w-auto brightness-0 invert"
            />
          </Link>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-white opacity-50 hover:opacity-100 transition-opacity"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-xs text-white opacity-30">
            © 2025 Red Conecta
          </p>
        </div>
      </div>
    </footer>
  )
}

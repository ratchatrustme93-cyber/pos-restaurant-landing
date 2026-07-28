import { restaurantInfo } from '../restaurantInfo'

const LINKS = [
  { href: '#menu', label: 'เมนู' },
  { href: '#hours', label: 'เวลา/ที่อยู่' },
  { href: '#gallery', label: 'แกลเลอรี' },
]

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 bg-base/90 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <a href="#top" className="font-display text-lg font-bold text-green">
          {restaurantInfo.name}
        </a>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-muted">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="group relative py-1 hover:text-ink transition-colors">
              {l.label}
              <span className="absolute left-0 -bottom-0.5 h-0.5 w-full origin-left scale-x-0 bg-orange transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

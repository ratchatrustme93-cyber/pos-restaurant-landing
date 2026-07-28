import { restaurantInfo } from '../restaurantInfo'

export default function Footer() {
  const { socials } = restaurantInfo
  const hasSocials = socials.facebook || socials.line || socials.instagram

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <span>
          © {new Date().getFullYear()} {restaurantInfo.name}
        </span>
        {hasSocials && (
          <div className="flex gap-4">
            {socials.facebook && (
              <a href={socials.facebook} className="hover:text-ink transition">
                Facebook
              </a>
            )}
            {socials.line && (
              <a href={socials.line} className="hover:text-ink transition">
                LINE
              </a>
            )}
            {socials.instagram && (
              <a href={socials.instagram} className="hover:text-ink transition">
                Instagram
              </a>
            )}
          </div>
        )}
      </div>
    </footer>
  )
}

import { Camera } from 'lucide-react'
import Reveal from './Reveal'

// TODO: วางรูปจริงไว้ที่ public/gallery/ แล้วแก้ path ตรงนี้ เช่น '/gallery/dish-1.jpg'
const PHOTOS = [null, null, null, null, null, null]

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-20">
      <Reveal>
        <h2 className="font-display text-3xl font-bold text-center mb-2">แกลเลอรี</h2>
      </Reveal>
      <Reveal delay={100}>
        <p className="text-muted text-center mb-10">บรรยากาศร้านและเมนูของเรา</p>
      </Reveal>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {PHOTOS.map((src, i) => (
          <Reveal key={i} delay={(i % 3) * 100}>
            {src ? (
              <img src={src} alt="" className="w-full aspect-square object-cover rounded-xl" />
            ) : (
              <div className="w-full aspect-square rounded-xl bg-surface flex flex-col items-center justify-center gap-2 text-muted">
                <Camera size={24} />
                <span className="text-xs text-center px-3">วางรูปที่ public/gallery/</span>
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  )
}

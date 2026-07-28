import { QrCode, Clock, MapPin } from 'lucide-react'
import { restaurantInfo } from '../restaurantInfo'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-green/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-14rem] left-[-8%] h-[30rem] w-[30rem] rounded-full bg-orange/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28 text-center">
        <Reveal>
          <span className="inline-flex items-center rounded-full bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-orange">
            🔥 เปิดให้บริการ
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-6 font-display text-4xl md:text-6xl font-bold leading-tight">
            {restaurantInfo.name}
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-6 max-w-xl mx-auto text-lg text-muted">{restaurantInfo.tagline}</p>
        </Reveal>

        <Reveal delay={300} className="mt-10 flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-2 rounded-full bg-surface px-5 py-2.5 text-sm">
            <QrCode size={16} className="text-green" /> สั่งอาหารผ่าน QR ที่โต๊ะ
          </div>
          <div className="flex items-center gap-2 rounded-full bg-surface px-5 py-2.5 text-sm">
            <Clock size={16} className="text-cyan" /> {restaurantInfo.hours[0]?.time}
          </div>
          <div className="flex items-center gap-2 rounded-full bg-surface px-5 py-2.5 text-sm">
            <MapPin size={16} className="text-pink" /> ดูแผนที่ด้านล่าง
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import { Clock, MapPin, Phone } from 'lucide-react'
import { restaurantInfo } from '../restaurantInfo'
import Reveal from './Reveal'

export default function HoursLocation() {
  return (
    <section id="hours" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-20">
      <div className="grid md:grid-cols-2 gap-8">
        <Reveal className="bg-surface rounded-xl p-6 space-y-4">
          <h3 className="font-display text-xl font-bold flex items-center gap-2">
            <Clock size={20} className="text-cyan" /> เวลาเปิด-ปิด
          </h3>
          <ul className="space-y-2 text-sm">
            {restaurantInfo.hours.map((h) => (
              <li key={h.day} className="flex justify-between text-muted">
                <span>{h.day}</span>
                <span className="text-ink">{h.time}</span>
              </li>
            ))}
          </ul>

          <h3 className="font-display text-xl font-bold flex items-center gap-2 pt-2">
            <Phone size={20} className="text-green" /> ติดต่อ
          </h3>
          <p className="text-sm text-muted">{restaurantInfo.phone}</p>

          <h3 className="font-display text-xl font-bold flex items-center gap-2 pt-2">
            <MapPin size={20} className="text-pink" /> ที่อยู่
          </h3>
          <p className="text-sm text-muted">{restaurantInfo.address}</p>
        </Reveal>

        <Reveal delay={150} className="bg-surface rounded-xl overflow-hidden min-h-[260px]">
          {restaurantInfo.mapEmbedUrl ? (
            <iframe
              title="แผนที่ร้าน"
              src={restaurantInfo.mapEmbedUrl}
              className="w-full h-full min-h-[260px] border-0"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full min-h-[260px] flex items-center justify-center text-muted text-sm text-center px-6">
              ใส่ Google Maps embed URL ใน src/restaurantInfo.js เพื่อแสดงแผนที่ตรงนี้
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}

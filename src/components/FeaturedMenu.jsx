import { useEffect, useState } from 'react'
import { restaurantInfo } from '../restaurantInfo'
import Reveal from './Reveal'

export default function FeaturedMenu() {
  const [categories, setCategories] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(`${restaurantInfo.apiBaseUrl}/api/menu`)
      .then((r) => r.json())
      .then(setCategories)
      .catch(() => setError(true))
  }, [])

  const items = (categories || [])
    .flatMap((c) => c.items.map((i) => ({ ...i, categoryName: c.name })))
    .filter((i) => i.available)
    .slice(0, 8)

  return (
    <section id="menu" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-20">
      <Reveal>
        <h2 className="font-display text-3xl font-bold text-center mb-2">เมนูเด่น</h2>
      </Reveal>
      <Reveal delay={100}>
        <p className="text-muted text-center mb-10">อัปเดตสด ๆ จากระบบร้านของเรา</p>
      </Reveal>

      {error && (
        <p className="text-center text-muted text-sm">
          ยังโหลดเมนูไม่ได้ตอนนี้ — ลองใหม่อีกครั้งภายหลัง
        </p>
      )}

      {!error && items.length === 0 && (
        <p className="text-center text-muted text-sm">ยังไม่มีเมนูให้แสดง</p>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.id} delay={(i % 4) * 100} className="bg-surface rounded-xl overflow-hidden">
            {item.imageUrl ? (
              <img src={item.imageUrl} alt={item.name} className="w-full h-36 object-cover" />
            ) : (
              <div className="w-full h-36 bg-surface2 flex items-center justify-center text-3xl">
                🍽️
              </div>
            )}
            <div className="p-4">
              <p className="font-semibold">{item.name}</p>
              <p className="text-muted text-xs mb-1">{item.categoryName}</p>
              {item.discountPrice != null ? (
                <p>
                  <span className="line-through text-muted text-sm mr-2">฿{item.price}</span>
                  <span className="text-orange font-bold">฿{item.discountPrice}</span>
                </p>
              ) : (
                <p className="font-bold text-green">฿{item.price}</p>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

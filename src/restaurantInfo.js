// TODO: แก้ข้อมูลจริงของร้านตรงนี้ที่เดียว — ทุก component ดึงจากไฟล์นี้
export const restaurantInfo = {
  name: 'ร้านอาหารของคุณ',
  tagline: 'อาหารอร่อย บรรยากาศดี สั่งง่ายผ่าน QR code ที่โต๊ะ',
  phone: '08X-XXX-XXXX',
  address: 'XXX ถนน... ตำบล/แขวง... อำเภอ/เขต... จังหวัด... XXXXX',
  hours: [
    { day: 'จันทร์ - ศุกร์', time: '11:00 - 21:00' },
    { day: 'เสาร์ - อาทิตย์', time: '10:00 - 22:00' },
  ],
  mapEmbedUrl: '', // TODO: วาง Google Maps embed URL (Share > Embed a map)
  socials: {
    facebook: '',
    line: '',
    instagram: '',
  },
  // POS backend that serves the live menu — change to your LAN IP if viewing from another device
  apiBaseUrl: 'http://localhost:3010',
}

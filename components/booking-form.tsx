'use client'

import { useState, type FormEvent } from 'react'
import { BUSINESS, CURTAIN_PRODUCTS, SOFA_PRODUCTS, buildWhatsAppUrl } from '@/lib/site-data'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export function BookingForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [zone, setZone] = useState('شمال الرياض')
  const [district, setDistrict] = useState('')
  const [interest, setInterest] = useState(CURTAIN_PRODUCTS[0].name)
  const [preferredTime, setPreferredTime] = useState('مساءً (4:00 م – 10:00 م)')
  const [details, setDetails] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const lines = [
      `السلام عليكم، طلب حجز موعد أخذ مقاسات وتوصيل عينات مجاناً من ${BUSINESS.name}:`,
      `• الاسم: ${name}`,
      `• الجوال: ${phone}`,
      `• المنطقة والحي: ${zone}${district ? ` — حي ${district}` : ''}`,
      `• المنتج المطلوب: ${interest}`,
      `• الوقت المناسب للزيارة: ${preferredTime}`,
      details ? `• تفاصيل إضافية: ${details}` : null,
    ].filter(Boolean)

    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[14px] border border-[rgba(241,233,218,0.22)] bg-gradient-to-b from-[#2c1f15]/55 to-[#160f0a]/45 p-6 sm:p-8"
    >
      <div>
        <span className="qr-eyebrow">خدمة منزلية مجانية في الرياض</span>
        <h2 className="mt-1.5 text-2xl font-semibold text-[#f3ecdd]">
          احجز موعد زيارة الفني والعينات
        </h2>
        <p className="mt-1.5 text-xs text-[#a99c84]">
          أدخل بياناتك لإرسال طلب الموعد مباشرة عبر واتساب على الرقم{' '}
          <bdi dir="ltr">{BUSINESS.phoneDisplay}</bdi>.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="book-name" className="mb-1.5 block text-xs text-[#cabfa6]">
            الاسم الكامل
          </label>
          <input
            id="book-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="أدخل اسمك"
            className="w-full rounded-lg border border-[rgba(241,233,218,0.22)] bg-black/20 px-4 py-2.5 text-sm text-[#f3ecdd] placeholder:text-[#a99c84]/80 focus:border-[#d29a8c] focus:bg-black/30 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="book-phone" className="mb-1.5 block text-xs text-[#cabfa6]">
            رقم الجوال / الواتساب
          </label>
          <input
            id="book-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="05XXXXXXXX"
            className="w-full rounded-lg border border-[rgba(241,233,218,0.22)] bg-black/20 px-4 py-2.5 text-sm text-[#f3ecdd] placeholder:text-[#a99c84]/80 focus:border-[#d29a8c] focus:bg-black/30 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="book-zone" className="mb-1.5 block text-xs text-[#cabfa6]">
            نطاق الرياض
          </label>
          <select
            id="book-zone"
            value={zone}
            onChange={(e) => setZone(e.target.value)}
            className="w-full rounded-lg border border-[rgba(241,233,218,0.22)] bg-[#1c130d] px-4 py-2.5 text-sm text-[#f3ecdd] focus:border-[#d29a8c] focus:outline-none"
          >
            <option value="شمال الرياض">شمال الرياض</option>
            <option value="شرق الرياض">شرق الرياض</option>
            <option value="غرب الرياض">غرب الرياض</option>
            <option value="جنوب الرياض">جنوب الرياض</option>
            <option value="وسط الرياض">وسط الرياض</option>
          </select>
        </div>

        <div>
          <label htmlFor="book-district" className="mb-1.5 block text-xs text-[#cabfa6]">
            اسم الحي
          </label>
          <input
            id="book-district"
            type="text"
            required
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            placeholder="مثال: الياسمين، المونسية، السويدي..."
            className="w-full rounded-lg border border-[rgba(241,233,218,0.22)] bg-black/20 px-4 py-2.5 text-sm text-[#f3ecdd] placeholder:text-[#a99c84]/80 focus:border-[#d29a8c] focus:bg-black/30 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="book-interest" className="mb-1.5 block text-xs text-[#cabfa6]">
            النوع المطلوب
          </label>
          <select
            id="book-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="w-full rounded-lg border border-[rgba(241,233,218,0.22)] bg-[#1c130d] px-4 py-2.5 text-sm text-[#f3ecdd] focus:border-[#d29a8c] focus:outline-none"
          >
            <optgroup label="أنظمة الستائر">
              {CURTAIN_PRODUCTS.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="قسم الكنب والمجالس">
              {SOFA_PRODUCTS.map((s) => (
                <option key={s.slug} value={s.name}>
                  {s.name}
                </option>
              ))}
            </optgroup>
            <option value="ستائر + تفصيل كنب ومجالس">ستائر + تفصيل كنب ومجالس</option>
          </select>
        </div>

        <div>
          <label htmlFor="book-time" className="mb-1.5 block text-xs text-[#cabfa6]">
            الوقت المناسب للزيارة
          </label>
          <select
            id="book-time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full rounded-lg border border-[rgba(241,233,218,0.22)] bg-[#1c130d] px-4 py-2.5 text-sm text-[#f3ecdd] focus:border-[#d29a8c] focus:outline-none"
          >
            <option value="صباحاً (10:00 ص – 1:00 م)">صباحاً (10:00 ص – 1:00 م)</option>
            <option value="عصراً (1:00 م – 4:00 م)">عصراً (1:00 م – 4:00 م)</option>
            <option value="مساءً (4:00 م – 10:00 م)">مساءً (4:00 م – 10:00 م)</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="book-details" className="mb-1.5 block text-xs text-[#cabfa6]">
          تفاصيل إضافية (عدد النوافذ أو مقاس الكنب التقريبي)
        </label>
        <textarea
          id="book-details"
          rows={3}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="اكتب ملاحظاتك هنا..."
          className="w-full rounded-lg border border-[rgba(241,233,218,0.22)] bg-black/20 px-4 py-2.5 text-sm text-[#f3ecdd] placeholder:text-[#a99c84]/80 focus:border-[#d29a8c] focus:bg-black/30 focus:outline-none"
        />
      </div>

      <button type="submit" className="qr-btn-primary w-full py-3.5 text-sm sm:text-base">
        <WhatsAppIcon className="h-5 w-5" />
        <span>إرسال طلب الموعد عبر واتساب</span>
      </button>
    </form>
  )
}

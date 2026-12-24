import { MessageCircle } from 'lucide-react'
import { INFO, waLink } from '../lib/info.js'

/** Mengisi sisa baris grid layanan (7 layanan): 2 kolom di desktop, 1 di tablet. */
export default function KartuTanya() {
  return (
    <div className="flex h-full flex-col items-start justify-center rounded-2xl bg-primary p-7 text-white sm:p-8 lg:p-10">
      <h3 className="text-2xl text-white">Belum yakin butuh perawatan apa?</h3>
      <p className="mt-3 max-w-md leading-relaxed text-white/80">
        Ceritakan keluhan Anda lewat WhatsApp. Admin akan membantu mengatur jadwal
        periksa.
      </p>
      <a
        href={waLink(`${INFO.waSalam}, saya mau tanya soal keluhan gigi saya.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-accent mt-6"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
        Tanya via WhatsApp
      </a>
    </div>
  )
}

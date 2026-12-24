import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarCheck, MessageCircle, TriangleAlert } from 'lucide-react'
import { keluhan } from '../data/keluhan.js'
import { INFO, waLink } from '../lib/info.js'

function Jawaban({ item }) {
  const pesan =
    item.id === 'bingung'
      ? `${INFO.waSalam}, saya mau tanya soal keluhan gigi saya.`
      : `${INFO.waSalam}, saya mau tanya. Keluhan saya: ${item.teks.toLowerCase()}.`

  return (
    <>
      <p className="text-sm text-muted">Kemungkinan yang Anda butuhkan</p>
      <h3 className="mt-1 text-2xl text-primary lg:text-3xl">{item.layanan}</h3>
      <p className="mt-4 max-w-prose leading-relaxed text-ink/80">{item.penjelasan}</p>

      {item.darurat && (
        <p className="mt-4 flex gap-2.5 rounded-lg bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          {item.darurat}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link
          to={`/reservasi?layanan=${encodeURIComponent(item.layanan)}`}
          state={item.id === 'bingung' ? undefined : { keluhan: item.teks }}
          className="btn-accent"
        >
          <CalendarCheck className="h-4 w-4" strokeWidth={2.2} />
          Buat janji
        </Link>
        <a href={waLink(pesan)} target="_blank" rel="noopener noreferrer" className="btn-outline">
          <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
          Tanya via WhatsApp
        </a>
      </div>
    </>
  )
}

/**
 * Pasien memilih keluhan dengan bahasanya sendiri, lalu melihat layanan yang cocok.
 * HP: jawaban terbuka tepat di bawah pilihan. Desktop: jawaban di kolom kanan.
 */
export default function PilihKeluhan() {
  const [aktifId, setAktifId] = useState(keluhan[0].id)
  const aktif = keluhan.find((k) => k.id === aktifId)

  return (
    <section id="keluhan" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="container-px">
        <h2 className="text-3xl text-primary sm:text-4xl">Gigi Anda kenapa?</h2>
        <p className="mt-3 text-muted">Pilih yang paling mirip dengan yang Anda rasakan.</p>

        <div className="mt-8 grid gap-x-16 lg:mt-10 lg:grid-cols-2">
          <ul className="border-t border-primary/10">
            {keluhan.map((k) => {
              const dipilih = k.id === aktifId
              return (
                <li key={k.id} className="border-b border-primary/10">
                  <button
                    type="button"
                    onClick={() => setAktifId(k.id)}
                    aria-pressed={dipilih}
                    className={`flex w-full items-center gap-4 py-4 text-left font-display text-lg font-semibold leading-snug tracking-tight transition-colors sm:text-xl ${
                      dipilih ? 'text-primary' : 'text-ink/60 hover:text-secondary'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 rounded-full border-2 transition-all duration-200 ${
                        dipilih ? 'border-[6px] border-secondary' : 'border-primary/30'
                      }`}
                    />
                    {k.teks}
                  </button>
                  {dipilih && (
                    <div className="pb-7 pt-1 lg:hidden">
                      <Jawaban item={k} />
                    </div>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="hidden lg:block" aria-live="polite">
            <div key={aktif.id} className="jawaban-masuk sticky top-28 rounded-2xl bg-soft p-9">
              <Jawaban item={aktif} />
            </div>
          </div>
        </div>

        <p className="mt-8 text-sm text-muted">
          Ini gambaran awal, bukan diagnosis. Penyebab pastinya baru diketahui setelah
          diperiksa dokter.
        </p>
      </div>
    </section>
  )
}

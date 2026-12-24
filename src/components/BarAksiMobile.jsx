import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CalendarCheck, MessageCircle } from 'lucide-react'
import { INFO, waLink } from '../lib/info.js'

/**
 * Tombol tetap di bawah layar (HP & tablet kecil).
 * Di Beranda baru muncul setelah tombol hero terlewati, supaya tidak dobel.
 */
export default function BarAksiMobile() {
  const { pathname } = useLocation()
  const diBeranda = pathname === '/'
  const [lewatHero, setLewatHero] = useState(false)

  useEffect(() => {
    const cek = () => setLewatHero(window.scrollY > 480)
    cek()
    window.addEventListener('scroll', cek, { passive: true })
    return () => window.removeEventListener('scroll', cek)
  }, [pathname])

  const tampil = !diBeranda || lewatHero

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-primary/10 bg-white px-4 pt-3 transition-[transform,visibility] duration-300 md:hidden ${
        tampil ? 'visible translate-y-0' : 'invisible translate-y-full'
      }`}
      style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
    >
      <div className="grid grid-cols-2 gap-3">
        <a
          href={waLink(`${INFO.waSalam}, saya ingin bertanya seputar layanan praktek.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline px-3"
        >
          <MessageCircle className="h-5 w-5 text-[#128C4A]" strokeWidth={2.2} />
          WhatsApp
        </a>
        <Link to="/reservasi" className="btn-accent px-3">
          <CalendarCheck className="h-5 w-5" strokeWidth={2.2} />
          Buat Janji
        </Link>
      </div>
    </div>
  )
}

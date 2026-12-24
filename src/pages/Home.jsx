import { Link } from 'react-router-dom'
import {
  CalendarCheck,
  ArrowRight,
  Stethoscope,
  GraduationCap,
  CalendarDays,
  Star,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  ExternalLink,
  PhoneCall,
  ClipboardList,
  CheckCircle2,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import KartuTanya from '../components/KartuTanya.jsx'
import ScheduleTable from '../components/ScheduleTable.jsx'
import PilihKeluhan from '../components/PilihKeluhan.jsx'
import StatusPraktek from '../components/StatusPraktek.jsx'
import { services } from '../data/services.js'
import { INFO, waLink } from '../lib/info.js'

const trustItems = [
  // Rating Google Maps per Desember 2026. Perbarui angkanya sesekali.
  { icon: Star, title: '5,0 di Google', sub: 'Dari 26 ulasan pasien', href: INFO.mapsLink },
  { icon: Stethoscope, title: 'Berpengalaman', sub: 'Ditangani langsung oleh dokter gigi' },
  { icon: GraduationCap, title: 'M.Kes', sub: 'Magister Kesehatan' },
  { icon: CalendarDays, title: 'Buka 6 Hari', sub: 'Senin – Sabtu setiap minggu' },
]

const langkah = [
  {
    icon: PhoneCall,
    title: 'Hubungi via WhatsApp',
    desc: 'Klik tombol WhatsApp dan mulai percakapan dengan praktek kami.',
  },
  {
    icon: ClipboardList,
    title: 'Sampaikan Keluhan & Pilih Jadwal',
    desc: 'Ceritakan keluhan Anda dan tentukan hari kunjungan yang diinginkan.',
  },
  {
    icon: CheckCircle2,
    title: 'Datang Sesuai Janji',
    desc: 'Datang ke praktek pada hari yang disepakati. Antrian diatur oleh dokter.',
  },
]

export default function Home() {
  return (
    <>
      {/* ============================ HERO ============================
          Teks di kiri, foto ruang praktek penuh sampai tepi kanan layar. */}
      <section className="hero-malam relative overflow-hidden pt-[72px] text-white">
        <div className="container-px flex pb-12 pt-12 sm:pt-16 lg:min-h-[min(calc(100svh-72px),760px)] lg:items-center lg:py-16">
          <div className="lg:w-1/2 lg:pr-12">
            <StatusPraktek gelap className="text-[15px] sm:text-base" />

            <h1 className="mt-5 max-w-[13ch] text-balance text-[2.6rem] font-bold leading-[1.08] text-white sm:text-6xl lg:text-[3.4rem] xl:text-[4.1rem]">
              Pulang kerja, masih sempat ke dokter gigi.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
              Praktek {INFO.dokter} di Ruko Alaya Junction, Samarinda. Buka Senin sampai
              Sabtu malam, jadi Anda tidak perlu izin kerja.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/reservasi" className="btn-accent px-7 py-3.5 text-base">
                <CalendarCheck className="h-5 w-5" strokeWidth={2.2} />
                Buat janji
              </Link>
              <a
                href={waLink(`${INFO.waSalam}, saya ingin bertanya seputar layanan praktek.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
                Tanya via WhatsApp
              </a>
            </div>
          </div>
        </div>

        <img
          src="/images/hero-klinik.jpg"
          alt="Ruang praktek drg. Rochmad dengan kursi periksa dan peralatan gigi"
          width="1086"
          height="1448"
          fetchpriority="high"
          className="aspect-[5/4] w-full object-cover object-[50%_62%] lg:absolute lg:bottom-0 lg:right-0 lg:top-[72px] lg:aspect-auto lg:h-[calc(100%-72px)] lg:w-1/2"
        />
      </section>

      {/* ============================ KELUHAN ============================ */}
      <PilihKeluhan />

      {/* ============================ TRUST STRIP ============================ */}
      <section className="border-y border-primary/[0.08] bg-white">
        <div className="container-px">
          <Reveal className="grid grid-cols-2 divide-primary/[0.08] lg:grid-cols-4 lg:divide-x">
            {trustItems.map(({ icon: Icon, title, sub, href }) => {
              const Tag = href ? 'a' : 'div'
              return (
                <Tag
                  key={title}
                  {...(href && { href, target: '_blank', rel: 'noopener noreferrer' })}
                  className={`flex items-center gap-4 px-2 py-6 lg:px-8 ${
                    href ? 'transition-colors hover:bg-soft' : ''
                  }`}
                >
                  <Icon className="h-7 w-7 shrink-0 text-secondary" strokeWidth={1.6} />
                  <div>
                    <div className="font-display text-[15px] font-semibold text-primary">{title}</div>
                    <div className={`text-xs text-muted ${href ? 'underline underline-offset-2' : ''}`}>{sub}</div>
                  </div>
                </Tag>
              )
            })}
          </Reveal>
        </div>
      </section>

      {/* ============================ TENTANG DOKTER ============================ */}
      <section id="tentang" className="scroll-mt-24 py-20 sm:py-28">
        <div className="container-px grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl">
                {/* TODO: Replace with actual photo (gambar contoh dari Unsplash) */}
                <img
                  src="/images/dokter.jpg"
                  alt="Foto drg. Rochmad Koesbiantoro, M.Kes"
                  loading="lazy"
                  className="aspect-[5/6] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="order-1 lg:order-2">
            <h2 className="text-3xl text-primary sm:text-4xl">{INFO.dokter}</h2>
            <p className="mt-5 leading-relaxed text-muted">
              {INFO.dokter} adalah dokter gigi berpengalaman yang berpraktek di Ruko
              Alaya Junction, Samarinda. Dengan gelar Magister Kesehatan (M.Kes),
              beliau berkomitmen memberikan pelayanan kesehatan gigi yang berkualitas
              dalam suasana yang nyaman dan ramah.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {/* TODO: Konfirmasi nomor STR & keanggotaan PDGI ke klien */}
              {['drg.', 'M.Kes', 'Anggota PDGI'].map((b) => (
                <span
                  key={b}
                  className="rounded-lg border border-secondary/15 bg-soft px-3.5 py-1.5 text-sm font-semibold text-primary"
                >
                  {b}
                </span>
              ))}
            </div>

            <Link to="/reservasi" className="btn-primary mt-8">
              <CalendarCheck className="h-4 w-4" strokeWidth={2.2} />
              Buat Janji Konsultasi
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================ LAYANAN ============================ */}
      <section id="layanan" className="scroll-mt-24 bg-soft/50 py-20 sm:py-28">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl text-primary sm:text-4xl">
              Perawatan Gigi yang Lengkap &amp; Terpercaya
            </h2>
            <p className="mt-4 text-muted">
              Berbagai layanan untuk menjaga dan merawat kesehatan gigi serta mulut
              Anda dan keluarga.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={i * 70}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
            <Reveal delay={services.length * 70} className="lg:col-span-2">
              <KartuTanya />
            </Reveal>
          </div>

          <Reveal className="mt-10 text-center">
            <Link to="/layanan" className="btn-outline">
              Lihat Detail Semua Layanan
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-4 text-xs text-muted">
              Untuk informasi biaya perawatan, silakan tanyakan langsung via WhatsApp.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============================ JADWAL ============================ */}
      <section id="jadwal" className="scroll-mt-24 py-20 sm:py-28">
        <div className="container-px grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="text-3xl text-primary sm:text-4xl">
              Kami Buka 6 Hari dalam Seminggu
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Praktek beroperasi setiap malam pada hari kerja, sehingga Anda tetap
              bisa berkunjung setelah aktivitas seharian. Tutup pada hari Minggu dan
              hari besar nasional.
            </p>
            <StatusPraktek className="mt-6 text-lg" />
          </Reveal>

          <Reveal delay={120}>
            <ScheduleTable />
          </Reveal>
        </div>
      </section>

      {/* ============================ CARA RESERVASI ============================ */}
      <section className="relative overflow-hidden bg-soft/60 py-20 sm:py-28">
        <div className="container-px relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl text-primary sm:text-4xl">
              Tiga Langkah Mudah Membuat Janji
            </h2>
          </Reveal>

          <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {/* Garis penghubung antar langkah (desktop) */}
            <div className="absolute left-[16.6%] right-[16.6%] top-7 hidden border-t-2 border-dashed border-secondary/25 md:block" />

            {langkah.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 100} className="relative text-center">
                <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary text-accent shadow-lift">
                  <Icon className="h-6 w-6" strokeWidth={2} />
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-lg bg-accent font-display text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 text-lg text-primary">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">{desc}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <Link to="/reservasi" className="btn-accent px-7 py-3.5 text-base">
              <CalendarCheck className="h-5 w-5" strokeWidth={2.2} />
              Mulai Reservasi
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================ LOKASI ============================ */}
      <section id="lokasi" className="scroll-mt-24 py-20 sm:py-28">
        <div className="container-px grid items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <h2 className="text-3xl text-primary sm:text-4xl">Mudah Ditemukan</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Kami berlokasi di Ruko Alaya Junction, Samarinda. Berikut informasi
              lengkap untuk berkunjung.
            </p>

            <ul className="mt-7 space-y-4">
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-soft text-secondary">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-semibold text-ink">Alamat</div>
                  <p className="text-sm text-muted">
                    {INFO.alamat}, {INFO.alamatKota}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-soft text-secondary">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-semibold text-ink">Reservasi (WhatsApp)</div>
                  <a href={`tel:${INFO.telpDial}`} className="text-sm text-muted hover:text-primary">
                    {INFO.telpDisplayLocal}
                  </a>
                  <p className="text-xs text-muted">
                    {INFO.contactName} — {INFO.contactRole}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-soft text-secondary">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-semibold text-ink">Jam Praktek</div>
                  <p className="text-sm text-muted">{INFO.jamBuka}</p>
                </div>
              </li>
            </ul>

            <a
              href={INFO.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-8"
            >
              <ExternalLink className="h-4 w-4" />
              Buka di Google Maps
            </a>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full min-h-[340px] overflow-hidden rounded-3xl border border-primary/10 shadow-soft">
              <iframe
                title="Lokasi Praktek drg. Rochmad Koesbiantoro"
                src={INFO.mapsEmbed}
                className="h-full min-h-[340px] w-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================ CTA FINAL ============================ */}
      <section className="container-px pb-4">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-primary px-7 py-14 text-center text-white shadow-lift sm:px-12 sm:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(45,212,191,0.28),transparent_45%),radial-gradient(circle_at_0%_100%,rgba(37,99,235,0.45),transparent_50%)]" />
          <div className="relative">
            <h2 className="mx-auto max-w-xl text-3xl text-white sm:text-4xl">
              Siap Konsultasikan Masalah Gigi Anda?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-white/85">
              Jangan tunda kesehatan gigi Anda. Hubungi kami sekarang dan dapatkan
              penanganan terbaik dari {INFO.dokterShort}.
            </p>
            <a
              href={waLink(`${INFO.waSalam}, saya ingin konsultasi masalah gigi.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-8 px-8 py-4 text-base"
            >
              <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
              Chat WhatsApp Sekarang
            </a>
          </div>
        </Reveal>
      </section>
    </>
  )
}

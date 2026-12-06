import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  CalendarCheck,
  ArrowRight,
  Stethoscope,
  GraduationCap,
  CalendarDays,
  MessageSquare,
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
import ScheduleTable from '../components/ScheduleTable.jsx'
import { services } from '../data/services.js'
import { INFO, waLink } from '../lib/info.js'

const trustItems = [
  { icon: Stethoscope, title: 'Berpengalaman', sub: 'Ditangani langsung oleh dokter gigi' },
  { icon: GraduationCap, title: 'M.Kes', sub: 'Magister Kesehatan' },
  { icon: CalendarDays, title: 'Buka 6 Hari', sub: 'Senin – Sabtu setiap minggu' },
  { icon: MessageSquare, title: 'Reservasi Mudah', sub: 'Cukup via WhatsApp' },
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
      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-soft via-soft/60 to-bg pb-16 pt-28 sm:pb-20 lg:pb-24 lg:pt-36">
        <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

        <div className="container-px relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Kiri: teks */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-lg border border-secondary/15 bg-white px-3 py-1.5 text-sm font-medium text-primary shadow-soft">
                <ShieldCheck className="h-4 w-4 text-secondary" />
                Praktek dokter gigi terdaftar &amp; berlisensi
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="mt-6 text-[2.5rem] font-bold leading-[1.1] text-primary sm:text-5xl lg:text-[3.6rem]">
                Senyum Sehat, Hidup Lebih{' '}
                <span className="mark-mint whitespace-nowrap">Percaya Diri</span>
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Perawatan gigi untuk Anda dan keluarga bersama{' '}
                <strong className="font-semibold text-ink">{INFO.dokter}</strong> di Ruko
                Alaya Junction, Samarinda. Buka setiap malam, Senin – Sabtu.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link to="/reservasi" className="btn-accent animate-pulse-ring px-7 py-3.5 text-base">
                  <CalendarCheck className="h-5 w-5" strokeWidth={2.2} />
                  Buat Janji Sekarang
                </Link>
                <a href="#layanan" className="btn-outline px-7 py-3.5 text-base">
                  Lihat Layanan
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={380}>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                {['Reservasi via WhatsApp', 'Buka 19.00 – 22.00 WITA', 'Ditangani langsung dokter'].map(
                  (t) => (
                    <li key={t} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-accent" strokeWidth={2.4} />
                      {t}
                    </li>
                  )
                )}
              </ul>
            </Reveal>
          </div>

          {/* Kanan: komposisi foto */}
          <Reveal delay={150} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -right-6 -top-6 h-40 w-40 rounded-[2rem] bg-accent/25 blur-[2px]" />
            <div className="absolute -bottom-6 -left-6 h-28 w-28 rounded-[1.5rem] border-2 border-dashed border-secondary/30" />

            <div className="relative overflow-hidden rounded-[2rem] border-[6px] border-white shadow-lift">
              <img
                src="/images/hero-klinik.jpg"
                alt="Ruang praktek dokter gigi drg. Rochmad di Samarinda"
                className="aspect-[4/5] w-full object-cover sm:aspect-square lg:aspect-[1/1.05]"
              />
            </div>

            {/* Kartu dokter melayang */}
            <div className="absolute -left-4 bottom-8 flex items-center gap-3 rounded-2xl border border-primary/[0.06] bg-white/95 p-3 pr-5 shadow-lift backdrop-blur sm:-left-10">
              <img
                src="/images/dokter.jpg"
                alt=""
                className="h-12 w-12 rounded-xl object-cover object-top"
              />
              <div className="leading-tight">
                <div className="font-display text-sm font-semibold text-primary">
                  {INFO.dokterShort}, M.Kes
                </div>
                <div className="text-xs text-muted">Dokter Gigi</div>
              </div>
            </div>

            {/* Chip jam buka */}
            <div className="absolute -right-3 top-8 flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2.5 text-white shadow-lift sm:-right-6">
              <Clock className="h-4 w-4 text-accent" />
              <span className="text-xs font-semibold">19.00 – 22.00 WITA</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================ TRUST STRIP ============================ */}
      <section className="border-y border-primary/[0.08] bg-white">
        <div className="container-px">
          <Reveal className="grid grid-cols-2 divide-primary/[0.08] lg:grid-cols-4 lg:divide-x">
            {trustItems.map(({ icon: Icon, title, sub }) => (
              <div key={title} className="flex items-center gap-4 px-2 py-6 lg:px-8">
                <Icon className="h-7 w-7 shrink-0 text-secondary" strokeWidth={1.6} />
                <div>
                  <div className="font-display text-[15px] font-semibold text-primary">{title}</div>
                  <div className="text-xs text-muted">{sub}</div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ============================ TENTANG DOKTER ============================ */}
      <section id="tentang" className="scroll-mt-24 py-20 sm:py-28">
        <div className="container-px grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              <div className="bg-dots absolute -left-5 -top-5 h-32 w-32 rounded-2xl" />
              <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-2xl bg-accent/30" />
              <div className="relative overflow-hidden rounded-[2rem] border-[6px] border-white shadow-lift">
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
            <span className="eyebrow">Kenalan dengan Doktermu</span>
            <h2 className="mt-4 text-3xl text-primary sm:text-4xl">{INFO.dokter}</h2>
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
            <span className="eyebrow">Layanan Kami</span>
            <h2 className="mt-4 text-3xl text-primary sm:text-4xl">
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
            <span className="eyebrow">Jadwal Praktek</span>
            <h2 className="mt-4 text-3xl text-primary sm:text-4xl">
              Kami Buka 6 Hari dalam Seminggu
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Praktek beroperasi setiap malam pada hari kerja, sehingga Anda tetap
              bisa berkunjung setelah aktivitas seharian. Tutup pada hari Minggu dan
              hari besar nasional.
            </p>
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-accent/30 bg-accent/10 p-4">
              <Clock className="h-6 w-6 shrink-0 text-primary" />
              <p className="text-sm font-semibold text-primary">
                Senin – Sabtu · 19.00 – 22.00 WITA
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <ScheduleTable />
          </Reveal>
        </div>
      </section>

      {/* ============================ CARA RESERVASI ============================ */}
      <section className="relative overflow-hidden bg-soft/60 py-20 sm:py-28">
        <div className="bg-dots pointer-events-none absolute inset-0 opacity-60" />
        <div className="container-px relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Cara Reservasi</span>
            <h2 className="mt-4 text-3xl text-primary sm:text-4xl">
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
            <span className="eyebrow">Lokasi Praktek</span>
            <h2 className="mt-4 text-3xl text-primary sm:text-4xl">Mudah Ditemukan</h2>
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

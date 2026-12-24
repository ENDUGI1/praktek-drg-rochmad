// ============================================================
// JADWAL PRAKTEK + status buka/tutup langsung (zona WITA, UTC+8)
// Senin–Sabtu 19.00–22.00 WITA. Minggu & hari besar nasional TUTUP.
// ============================================================
import { useEffect, useState } from 'react'

const JAM_BUKA = 19
const JAM_TUTUP = 22

// getUTCDay(): 0=Minggu, 1=Senin, ... 6=Sabtu
export const HARI = [
  { idx: 1, nama: 'Senin', jam: '19.00 – 22.00 WITA', buka: true },
  { idx: 2, nama: 'Selasa', jam: '19.00 – 22.00 WITA', buka: true },
  { idx: 3, nama: 'Rabu', jam: '19.00 – 22.00 WITA', buka: true },
  { idx: 4, nama: 'Kamis', jam: '19.00 – 22.00 WITA', buka: true },
  { idx: 5, nama: 'Jumat', jam: '19.00 – 22.00 WITA', buka: true },
  { idx: 6, nama: 'Sabtu', jam: '19.00 – 22.00 WITA', buka: true },
  { idx: 0, nama: 'Minggu', jam: 'Tutup', buka: false },
]

// Hari yang bisa dipilih saat reservasi (Senin–Sabtu)
export const HARI_RESERVASI = HARI.filter((h) => h.buka).map((h) => h.nama)

// Hari libur nasional menurut SKB 3 Menteri. Cuti bersama TIDAK dimasukkan
// karena bagi swasta tergantung keputusan praktek.
// Sumber 2027: setneg.go.id (SKB No. 1205/2026, 3/2026, 2/2026).
// TODO: perbarui setiap tahun, dan tambahkan di sini bila dokter cuti.
const HARI_BESAR = {
  '2026-12-25': 'Natal',
  '2027-01-01': 'Tahun Baru',
  '2027-01-05': 'Isra Mikraj',
  '2027-02-06': 'Imlek',
  '2027-03-08': 'Nyepi',
  '2027-03-10': 'Idulfitri',
  '2027-03-11': 'Idulfitri',
  '2027-03-26': 'Wafat Yesus Kristus',
  '2027-03-28': 'Paskah',
  '2027-05-01': 'Hari Buruh',
  '2027-05-06': 'Kenaikan Yesus Kristus',
  '2027-05-17': 'Iduladha',
  '2027-05-20': 'Waisak',
  '2027-06-01': 'Hari Lahir Pancasila',
  '2027-06-06': 'Tahun Baru Islam',
  '2027-08-15': 'Maulid Nabi',
  '2027-08-17': 'Hari Kemerdekaan',
  '2027-12-25': 'Natal',
  '2027-12-26': 'Isra Mikraj',
}

const SEHARI = 24 * 3600000

// Info satu tanggal. `wita` = Date yang komponen UTC-nya sudah berisi jam WITA,
// jadi hasilnya sama di perangkat dengan zona waktu apa pun.
function infoHari(wita) {
  const hari = HARI.find((h) => h.idx === wita.getUTCDay())
  const libur = HARI_BESAR[wita.toISOString().slice(0, 10)] ?? null
  return { hari, libur, praktek: hari.buka && !libur }
}

/**
 * Status praktek saat ini.
 * kondisi: 'buka' | 'nanti' (buka malam ini) | 'tutup'
 * label + detail: teks siap tampil, mis. "Buka nanti malam" + "pukul 19.00 – 22.00 WITA"
 */
export function getStatus(now = new Date()) {
  const wita = new Date(now.getTime() + 8 * 3600000)
  const { hari, libur, praktek } = infoHari(wita)
  const jam = wita.getUTCHours()
  const dasar = { dayIdx: hari.idx, libur }

  if (praktek && jam >= JAM_BUKA && jam < JAM_TUTUP) {
    return { ...dasar, kondisi: 'buka', label: 'Buka sekarang', detail: 'sampai pukul 22.00 WITA' }
  }
  if (praktek && jam < JAM_BUKA) {
    return {
      ...dasar,
      kondisi: 'nanti',
      label: 'Buka nanti malam',
      detail: 'pukul 19.00 – 22.00 WITA',
    }
  }

  // Cari hari praktek berikutnya
  let n = 1
  while (n < 14 && !infoHari(new Date(wita.getTime() + n * SEHARI)).praktek) n += 1
  const berikut = infoHari(new Date(wita.getTime() + n * SEHARI)).hari.nama
  const kapan = n === 1 ? 'besok' : `hari ${berikut}`

  let label = 'Sudah tutup'
  if (libur) label = `Libur ${libur}`
  else if (!hari.buka) label = 'Hari ini tutup'

  return { ...dasar, kondisi: 'tutup', label, detail: `buka lagi ${kapan} pukul 19.00 WITA` }
}

// Status yang ikut berubah selama halaman terbuka
export function useStatus() {
  const [status, setStatus] = useState(() => getStatus())
  useEffect(() => {
    const id = setInterval(() => setStatus(getStatus()), 30000)
    return () => clearInterval(id)
  }, [])
  return status
}

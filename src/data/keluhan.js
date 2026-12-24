// ============================================================
// "GIGI ANDA KENAPA?" — keluhan dalam bahasa pasien → layanan yang cocok
// `layanan` harus sama persis dengan `name` di services.js.
// TODO: minta drg. Rochmad memeriksa isi `penjelasan` dan `darurat`.
// ============================================================
export const keluhan = [
  {
    id: 'ngilu',
    teks: 'Ngilu kalau minum dingin',
    penjelasan:
      'Bisa karena lapisan gigi menipis, gusi turun, atau ada lubang kecil yang belum terlihat. Dokter perlu memeriksa dulu untuk memastikan penyebabnya.',
    layanan: 'Pemeriksaan Gigi',
  },
  {
    id: 'berlubang',
    teks: 'Ada gigi yang berlubang',
    penjelasan:
      'Lubang yang belum dalam biasanya masih bisa ditambal. Makin cepat ditangani, makin besar peluang giginya dipertahankan.',
    layanan: 'Tambal Gigi',
  },
  {
    id: 'berdenyut',
    teks: 'Sakit berdenyut sampai susah tidur',
    penjelasan:
      'Sering kali tanda masalah sudah sampai ke saraf gigi. Dokter akan memeriksa apakah gigi bisa diselamatkan dengan perawatan saluran akar.',
    layanan: 'Perawatan Saluran Akar',
    darurat:
      'Kalau wajah ikut bengkak, demam, atau sulit menelan dan bernapas, langsung ke IGD terdekat.',
  },
  {
    id: 'karang',
    teks: 'Banyak karang gigi, gusi gampang berdarah',
    penjelasan:
      'Karang gigi tidak hilang dengan sikat gigi dan bisa membuat gusi meradang. Pembersihannya dilakukan dengan scaling.',
    layanan: 'Scaling / Pembersihan Karang Gigi',
  },
  {
    id: 'rusak',
    teks: 'Gigi sudah rusak parah atau tinggal akar',
    penjelasan:
      'Dokter akan menilai dulu apakah gigi masih bisa dirawat. Kalau tidak, pencabutan dilakukan dengan bius lokal.',
    layanan: 'Cabut Gigi',
  },
  {
    id: 'bingung',
    teks: 'Belum tahu, mau tanya dulu',
    penjelasan:
      'Tidak apa-apa. Ceritakan saja yang Anda rasakan, nanti dibantu menentukan perlu diperiksa atau tidak.',
    layanan: 'Konsultasi Gigi',
  },
]

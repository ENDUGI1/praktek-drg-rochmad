// ============================================================
// "GIGI ANDA KENAPA?" — keluhan dalam bahasa pasien → layanan yang cocok
// `layanan` harus sama persis dengan `name` di services.js.
// Isi dicocokkan dengan panduan NHS, Mayo Clinic, dan MouthHealthy (ADA), Des 2026:
//   nhs.uk/symptoms/toothache, mouthhealthy.org (sensitive-teeth, plaque)
// Belum diperiksa drg. Rochmad. Pakai kata "bisa"/"biasanya", jangan memastikan diagnosis.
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
      'Bisa jadi tanda masalahnya sudah sampai ke saraf gigi. Dokter akan memeriksa apakah gigi bisa diselamatkan dengan perawatan saluran akar.',
    layanan: 'Perawatan Saluran Akar',
    darurat:
      'Langsung ke IGD terdekat kalau wajah, sekitar mata, atau leher bengkak, disertai demam, atau sulit bernapas, menelan, atau berbicara.',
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
    id: 'berantakan',
    teks: 'Gigi berantakan, mau pasang behel',
    penjelasan:
      'Gigi yang berjejal lebih sulit dibersihkan. Dokter akan memeriksa dulu apakah behel cocok untuk Anda, lalu menjelaskan tahapannya.',
    layanan: 'Behel / Kawat Gigi',
  },
  {
    id: 'bingung',
    teks: 'Belum tahu, mau tanya dulu',
    penjelasan:
      'Tidak apa-apa. Ceritakan saja yang Anda rasakan, nanti dibantu menentukan perlu diperiksa atau tidak.',
    layanan: 'Konsultasi Gigi',
  },
]

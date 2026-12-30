/* GlowMix Lab — data kategori, bahan, dan kondisi kulit */
window.GlowData = (function () {
  var ALL = ['kering', 'berminyak', 'breakout', 'sensitif'];

  var SKINS = [
    { id: 'kering', label: 'Kering', sub: 'Terasa ketarik & butuh hidrasi ekstra' },
    { id: 'berminyak', label: 'Berminyak', sub: 'Cepat kilap di area T-zone' },
    { id: 'breakout', label: 'Breakout', sub: 'Muncul jerawat aktif & komedo' },
    { id: 'sensitif', label: 'Sensitif', sub: 'Mudah merah & perih kena aktif keras' }
  ];

  /* rank = urutan tekstur (0 = paling cair/bilas, 5 = paling akhir) */
  var CATS = [
    { id: 'cleanser', name: 'Cleanser', icon: 'waves', tone: 'blue', rank: 0, single: true, empty: 'Bilas, langkah pertama', pickSub: 'Bilas · Langkah pertama' },
    { id: 'toner', name: 'Toner', icon: 'droplet', tone: 'rose', rank: 1, empty: 'Sangat cair', pickSub: 'Cair · Menyiapkan kulit' },
    { id: 'serum', name: 'Serum', icon: 'flask', tone: 'violet', rank: 2, empty: 'Ringan · Konsentrat aktif', pickSub: 'Ringan · Konsentrat aktif' },
    { id: 'ampoule', name: 'Ampoule', icon: 'sparkle', tone: 'amber', rank: 3, empty: 'Sedikit kental', pickSub: 'Sedikit kental · Perawatan intensif' },
    { id: 'moisturizer', name: 'Moisturizer', icon: 'heart', tone: 'green', rank: 4, empty: 'Kental, mengunci hidrasi', pickSub: 'Kental · Mengunci hidrasi' },
    { id: 'sunscreen', name: 'Sunscreen', icon: 'sun', tone: 'sun', rank: 5, empty: 'Paling akhir (Pagi)', pickSub: 'Paling akhir · Pagi hari' }
  ];

  /* flags: retinol | exfoliant | vitc | rinse (bilas, kontak singkat) */
  var INGS = [
    { id: 'gentle-amino', cat: 'cleanser', name: 'Gentle Amino Cleanser', short: 'Gentle Cleanser', chip: 'Cleanser', sub: 'Low pH', tex: 'Bilas',
      desc: 'Membersihkan debu & sebum lembut tanpa mengikis kelembapan alami kulit.', pick: 'Low pH · Lembut untuk semua jenis kulit',
      safe: 'Niacinamide, HA, Retinol, Ceramide', avoid: 'Tidak ada bentrok utama', skin: ALL, caution: [], time: 'both', flags: ['rinse'] },
    { id: 'salicylic-cleanser', cat: 'cleanser', name: 'Salicylic Acid Cleanser', short: 'Salicylic Cleanser', chip: 'Cleanser', sub: 'BHA 1%', tex: 'Bilas',
      desc: 'Mengangkat sel kulit mati & membersihkan pori tersumbat pada kulit berjerawat.', pick: 'BHA 1% · Membersihkan pori tersumbat',
      safe: 'Niacinamide, Ceramide', avoid: 'Retinol, AHA/BHA Toner, Vit C', skin: ['berminyak', 'breakout'], caution: ['sensitif', 'kering'], time: 'both', flags: ['exfoliant', 'rinse'] },
    { id: 'cleansing-oil', cat: 'cleanser', name: 'Cleansing Oil', short: 'Cleansing Oil', chip: 'Cleanser', sub: 'Pelarut makeup', tex: 'Bilas',
      desc: 'Melarutkan sunscreen dan makeup sebelum cleanser kedua, nyaman untuk kulit kering.', pick: 'Pelarut makeup & sunscreen · Malam hari',
      safe: 'Semua bahan utama', avoid: 'Tidak ada bentrok utama', skin: ['kering', 'sensitif'], caution: ['berminyak'], time: 'pm', flags: ['rinse'] },

    { id: 'rose-toner', cat: 'toner', name: 'Hydrating Rose Toner', short: 'Rose Toner', chip: 'Toner', sub: 'Hidrasi', tex: 'Sangat cair',
      desc: 'Menyegarkan dan menyiapkan kulit agar bahan berikutnya meresap lebih baik.', pick: 'Hydration · Menyegarkan & menyiapkan kulit',
      safe: 'Semua bahan utama', avoid: 'Tidak ada bentrok utama', skin: ['kering', 'sensitif', 'berminyak'], caution: [], time: 'both', flags: [] },
    { id: 'aha-bha-toner', cat: 'toner', name: 'AHA/BHA Exfoliating Toner', short: 'AHA/BHA Toner', chip: 'Toner', sub: 'Exfoliant', tex: 'Cair',
      desc: 'Membantu eksfoliasi lembut untuk pori & tekstur wajah lebih halus.', pick: 'Exfoliant · Memperhalus pori & tekstur',
      safe: 'Hyaluronic Acid, Ceramide', avoid: 'Retinol, Vitamin C 15%', skin: ['berminyak', 'breakout'], caution: ['sensitif', 'kering'], time: 'pm', flags: ['exfoliant'] },
    { id: 'centella-toner', cat: 'toner', name: 'Centella Calming Toner', short: 'Centella Toner', chip: 'Toner', sub: 'Menenangkan', tex: 'Sangat cair',
      desc: 'Meredakan kemerahan dan menenangkan kulit yang mudah iritasi.', pick: 'Calming · Meredakan kemerahan',
      safe: 'Niacinamide, Ceramide, HA', avoid: 'Tidak ada bentrok utama', skin: ['sensitif', 'kering', 'breakout'], caution: [], time: 'both', flags: [] },

    { id: 'niacinamide', cat: 'serum', name: 'Niacinamide 5%', short: 'Niacinamide', chip: 'Serum', sub: 'Serum · Brightening', tex: 'Ringan',
      desc: 'Meratakan warna kulit, meredakan kemerahan, dan menjaga skin barrier.', pick: 'Brightening · Cocok untuk semua jenis kulit',
      safe: 'Semua bahan utama', avoid: 'Tidak ada bentrok utama', skin: ALL, caution: [], time: 'both', flags: [] },
    { id: 'retinol', cat: 'serum', name: 'Retinol 0.3%', short: 'Retinol 0.3%', chip: 'Serum', sub: 'Serum · Renewal', tex: 'Lebih kental',
      desc: 'Mempercepat regenerasi sel kulit malam & memperbaiki tekstur halus.', pick: 'Renewal · Percepat regenerasi sel kulit malam',
      safe: 'Niacinamide, Ceramide, HA', avoid: 'AHA/BHA Toner, Vitamin C 15%', skin: ['breakout', 'berminyak'], caution: ['sensitif'], time: 'pm', flags: ['retinol'] },
    { id: 'vitamin-c', cat: 'serum', name: 'Vitamin C 15%', short: 'Vitamin C 15%', chip: 'Serum', sub: 'Serum · Antioxidant', tex: 'Ringan',
      desc: 'Mencerahkan kulit dan melindungi dari radikal bebas sepanjang hari.', pick: 'Antioxidant · Mencerahkan & proteksi radikal bebas',
      safe: 'Niacinamide, Sunscreen, HA', avoid: 'Retinol, AHA/BHA Toner', skin: ['kering', 'berminyak'], caution: ['sensitif'], time: 'am', flags: ['vitc'] },
    { id: 'hyaluronic', cat: 'serum', name: 'Hyaluronic Acid', short: 'Hyaluronic Acid', chip: 'Serum', sub: 'Serum · Hydration', tex: 'Ringan',
      desc: 'Menarik dan mengunci air di lapisan kulit agar tampak kenyal.', pick: 'Hydration · Menarik & mengunci air di kulit',
      safe: 'Semua bahan utama', avoid: 'Tidak ada bentrok utama', skin: ALL, caution: [], time: 'both', flags: [] },

    { id: 'peptide-ampoule', cat: 'ampoule', name: 'Peptide Firming Ampoule', short: 'Peptide Ampoule', chip: 'Ampoule', sub: 'Ampoule · Firming', tex: 'Sedikit kental',
      desc: 'Membantu kulit tampak lebih kenyal dan elastis dengan formula pekat.', pick: 'Firming · Kulit tampak lebih kenyal',
      safe: 'Niacinamide, HA, Ceramide', avoid: 'Tidak ada bentrok utama', skin: ['kering', 'sensitif'], caution: [], time: 'both', flags: [] },
    { id: 'centella-ampoule', cat: 'ampoule', name: 'Centella Repair Ampoule', short: 'Centella Ampoule', chip: 'Ampoule', sub: 'Ampoule · Repair', tex: 'Sedikit kental',
      desc: 'Membantu memulihkan kulit yang lelah, merah, atau baru lepas dari breakout.', pick: 'Repair · Memulihkan kulit yang lelah',
      safe: 'Niacinamide, Ceramide, HA', avoid: 'Tidak ada bentrok utama', skin: ['sensitif', 'breakout', 'kering'], caution: [], time: 'both', flags: [] },
    { id: 'panthenol-ampoule', cat: 'ampoule', name: 'Panthenol Soothing Ampoule', short: 'Panthenol Ampoule', chip: 'Ampoule', sub: 'Ampoule · Soothing', tex: 'Sedikit kental',
      desc: 'Menenangkan dan melembapkan kulit kering yang terasa ketarik.', pick: 'Soothing · Menenangkan kulit kering',
      safe: 'Semua bahan utama', avoid: 'Tidak ada bentrok utama', skin: ['kering', 'sensitif'], caution: [], time: 'both', flags: [] },

    { id: 'ceramide-cream', cat: 'moisturizer', name: 'Ceramide Barrier Cream', short: 'Ceramide Cream', chip: 'Cream', sub: 'Moisturizer · Rich Cream', tex: 'Kental',
      desc: 'Mengunci hidrasi dan memperkuat pertahanan skin barrier semalaman.', pick: 'Rich cream · Memperkuat skin barrier',
      safe: 'Semua bahan aktif', avoid: 'Tidak ada bentrok utama', skin: ['kering', 'sensitif', 'breakout'], caution: [], time: 'both', flags: [] },
    { id: 'gel-moisturizer', cat: 'moisturizer', name: 'Oil-Free Gel Moisturizer', short: 'Gel Moisturizer', chip: 'Gel', sub: 'Moisturizer · Gel', tex: 'Gel ringan',
      desc: 'Melembapkan tanpa rasa lengket dan tidak menyumbat pori.', pick: 'Oil-free gel · Ringan di kulit berminyak',
      safe: 'Semua bahan aktif', avoid: 'Tidak ada bentrok utama', skin: ['berminyak', 'breakout'], caution: [], time: 'both', flags: [] },
    { id: 'night-balm', cat: 'moisturizer', name: 'Rich Night Balm', short: 'Night Balm', chip: 'Balm', sub: 'Moisturizer · Balm', tex: 'Sangat kental',
      desc: 'Lapisan penutup malam hari untuk kulit yang sangat kering.', pick: 'Balm · Penutup malam untuk kulit sangat kering',
      safe: 'Semua bahan aktif', avoid: 'Tidak ada bentrok utama', skin: ['kering', 'sensitif'], caution: ['berminyak', 'breakout'], time: 'pm', flags: [] },

    { id: 'spf50-gel', cat: 'sunscreen', name: 'SPF 50 Gel Sunscreen', short: 'SPF 50 Gel', chip: 'Sunscreen', sub: 'Sunscreen · PA++++', tex: 'Ringan',
      desc: 'Melindungi dari sinar UV dengan tekstur ringan yang nyaman untuk kulit berminyak.', pick: 'PA++++ · Ringan & tidak lengket',
      safe: 'Vitamin C, Niacinamide, HA', avoid: 'Tidak ada bentrok utama', skin: ['berminyak', 'breakout'], caution: [], time: 'am', flags: [] },
    { id: 'mineral-spf30', cat: 'sunscreen', name: 'Mineral Sunscreen SPF 30', short: 'Mineral SPF 30', chip: 'Sunscreen', sub: 'Sunscreen · Zinc oxide', tex: 'Kental',
      desc: 'Filter mineral yang lembut untuk kulit sensitif dan mudah merah.', pick: 'Zinc oxide · Lembut untuk kulit sensitif',
      safe: 'Niacinamide, Ceramide, HA', avoid: 'Tidak ada bentrok utama', skin: ['sensitif', 'kering'], caution: [], time: 'am', flags: [] },
    { id: 'hydrating-spf40', cat: 'sunscreen', name: 'Hydrating Sunscreen SPF 40', short: 'Hydrating SPF 40', chip: 'Sunscreen', sub: 'Sunscreen · Hidrasi', tex: 'Sedikit kental',
      desc: 'Proteksi UV sekaligus melembapkan kulit kering sepanjang hari.', pick: 'Hydrating · Proteksi UV + lembap',
      safe: 'Niacinamide, Vitamin C, HA', avoid: 'Tidak ada bentrok utama', skin: ['kering'], caution: ['berminyak'], time: 'am', flags: [] }
  ];

  return { ALL: ALL, SKINS: SKINS, CATS: CATS, INGS: INGS };
})();

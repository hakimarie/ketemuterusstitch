import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3, MapPin, Search } from "lucide-react";

export const restaurantGoogleAdsArticleMetadata = {
  "path": "/insight/google-ads-untuk-restoran-dan-coffee-shop/",
  "url": "https://www.ketemuterus.biz.id/insight/google-ads-untuk-restoran-dan-coffee-shop/",
  "title": "Google Ads untuk Restoran dan Coffee Shop: Kapan Layak Digunakan? | KetemuTerus",
  "description": "Pelajari kapan Google Ads layak digunakan restoran dan coffee shop, cara menilai margin, memilih kata kunci lokal, mengukur reservasi, telepon, dan kunjungan.",
  "headline": "Google Ads untuk Restoran dan Coffee Shop: Kapan Layak Digunakan?",
  "date": "2026-12-02"
} as const;

const sourceLinks = [
  { label: "Google Ads: cara kerja iklan dan pengaturan anggaran", url: "https://business.google.com/us/google-ads/how-ads-work/" },
  { label: "Google Ads Help: penargetan lokasi", url: "https://support.google.com/google-ads/answer/1722043?hl=id" },
  { label: "Google Ads Help: location assets", url: "https://support.google.com/google-ads/answer/2404182?hl=id" },
  { label: "Google Ads Help: aset iklan", url: "https://support.google.com/google-ads/answer/7331111?hl=id" },
];

function ArticleSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mt-12"><h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{title}</h2><div className="article-copy mt-5 space-y-5 text-base leading-8 text-slate-700">{children}</div></section>;
}

export default function RestaurantGoogleAdsArticlePage() {
  return <div className="min-h-screen bg-white font-sans text-slate-800 antialiased">
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-7 lg:px-8">
        <a href="/" className="text-xl font-extrabold tracking-tight text-slate-950">KetemuTerus</a>
        <a href="/layanan/digital-advertising/" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800"><ArrowLeft className="h-4 w-4"/> Layanan Digital Advertising</a>
      </div>
    </header>
    <main className="mx-auto max-w-4xl px-5 pb-20 pt-10 sm:px-7 sm:pt-14">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500"><a href="/" className="hover:text-blue-700">Beranda</a><span className="mx-2">/</span><a href="/insight/" className="hover:text-blue-700">Insight</a><span className="mx-2">/</span><span className="font-medium text-slate-700">Google Ads untuk F&B</span></nav>
      <article>
        <header className="mt-8 border-b border-slate-200 pb-9">
          <p className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-blue-700"><Search className="h-3.5 w-3.5"/> Panduan pemasaran F&B</p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-[-0.04em] text-slate-950 sm:text-5xl">{restaurantGoogleAdsArticleMetadata.headline}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Google Ads bisa membantu restoran ditemukan saat orang sedang mencari tempat makan. Namun, iklan berbayar tidak otomatis cocok untuk setiap bisnis. Keputusan yang sehat dimulai dari tujuan, margin, kapasitas, area layanan, dan kemampuan mengukur tindakan pelanggan.</p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500"><span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4"/>2 Desember 2026</span><span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4"/>7 menit baca</span><span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4"/>Untuk bisnis F&B lokal</span></div>
        </header>

        <div className="mt-9 rounded-3xl border border-blue-100 bg-blue-50/60 p-6 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Inti keputusan</p>
          <p className="mt-3 text-lg font-semibold leading-8 text-slate-900">Google Ads layak diuji ketika ada permintaan pencarian yang relevan, bisnis siap menerima pelanggan, dan nilai kontribusi dari pesanan atau kunjungan berpotensi menutup biaya akuisisi.</p>
          <p className="mt-3 text-sm leading-6 text-slate-600">Jika tiga hal itu belum jelas, rapikan penawaran, profil bisnis, pengalaman pelanggan, dan pengukuran lebih dulu.</p>
        </div>

        <ArticleSection title="1. Kenali situasi ketika pelanggan memang sedang mencari">
          <p>Restoran dan coffee shop punya pola permintaan yang berbeda. Sebagian orang sudah tahu apa yang dicari—misalnya restoran keluarga di area tertentu, coffee shop untuk bekerja, atau tempat makan yang buka larut malam. Sebagian lain baru menemukan sebuah tempat melalui rekomendasi, konten, atau unggahan teman.</p>
          <p>Google Search lebih masuk akal diuji ketika calon pelanggan menggunakan kata-kata yang menggambarkan kebutuhan dekat dengan keputusan, seperti “coffee shop dekat [area]”, “restoran keluarga [kota]”, atau “tempat brunch [area]”. Kata kunci harus disesuaikan dengan lokasi, menu, jam operasional, dan alasan orang memilih tempat tersebut. Jangan membeli trafik untuk pencarian yang tidak bisa dipenuhi bisnis.</p>
          <p>Jika tujuan utamanya memperkenalkan menu baru atau membangun ketertarikan pada audiens yang belum mencari, kanal berbasis konten atau sosial bisa lebih sesuai untuk tahap awal. Kanal tidak perlu dipilih berdasarkan tren; pilih berdasarkan perilaku pelanggan dan tujuan kampanye.</p>
        </ArticleSection>

        <ArticleSection title="2. Hitung kelayakan dari margin, bukan omzet">
          <p>Kesalahan umum saat merencanakan iklan adalah membandingkan biaya iklan dengan omzet kotor. Restoran perlu melihat berapa kontribusi yang tersisa setelah biaya bahan, kemasan, komisi platform (jika ada), dan biaya variabel lain.</p>
          <p>Contoh sederhana: sebuah coffee shop memperoleh tambahan pesanan dengan nilai transaksi Rp100.000. Setelah biaya bahan dan biaya variabel, kontribusi yang tersisa misalnya Rp45.000. Angka Rp45.000 inilah yang lebih relevan untuk menilai ruang biaya akuisisi—bukan Rp100.000 omzetnya. Ini ilustrasi perhitungan, bukan benchmark industri.</p>
          <p>Selanjutnya, tentukan berapa bagian kontribusi yang bersedia dialokasikan untuk memperoleh pelanggan baru. Jika bisnis hanya sanggup mengeluarkan Rp20.000 untuk mendapatkan satu pesanan baru, biaya per hasil yang jauh di atas angka itu perlu ditinjau. Perhitungan juga harus mempertimbangkan apakah pelanggan berpotensi datang kembali; jangan mengasumsikan repeat order tanpa data.</p>
          <p>Biaya iklan dan biaya jasa pengelolaan adalah dua pos berbeda. Masukkan keduanya ke dalam perhitungan agar keputusan tidak terlihat menguntungkan hanya karena salah satu biaya diabaikan.</p>
        </ArticleSection>

        <ArticleSection title="3. Pastikan operasional siap menerima permintaan">
          <p>Iklan dapat meningkatkan telepon, permintaan arah, kunjungan website, atau pertanyaan tentang reservasi. Namun, iklan tidak memperbaiki pengalaman setelah pelanggan datang. Sebelum menaikkan anggaran, pastikan informasi menu, harga, alamat, jam buka, nomor kontak, kapasitas tempat, dan cara reservasi sudah konsisten.</p>
          <p>Periksa juga apakah tim mampu menjawab telepon dan pesan pada jam kampanye aktif. Jika meja sering penuh, stok menu tidak stabil, atau staf belum punya alur menangani reservasi, tambahan permintaan justru bisa berujung pada pengalaman buruk.</p>
          <p>Untuk bisnis dengan lokasi fisik, Google menjelaskan bahwa location assets dapat menampilkan informasi lokasi dan membantu orang menemukan detail bisnis, termasuk petunjuk arah. Penggunaannya bergantung pada kelayakan dan pengaturan akun serta profil lokasi yang terhubung. Informasi profil bisnis harus akurat dan memang mewakili lokasi yang diiklankan.</p>
        </ArticleSection>

        <ArticleSection title="4. Pilih kampanye dan kata kunci berdasarkan tujuan">
          <p>Untuk menangkap permintaan yang sudah ada, kampanye Search dapat menjadi titik uji yang lebih mudah dipahami: bisnis memilih tema kata kunci, area target, pesan iklan, dan halaman tujuan. Kelompokkan pencarian berdasarkan niat, misalnya pencarian kategori tempat, menu spesifik, atau kebutuhan acara. Tinjau search terms secara berkala agar kata yang tidak relevan dapat dikecualikan.</p>
          <p>Jangan menganggap semua pencarian lokal harus ditargetkan dengan radius sekecil mungkin. Pengaturan lokasi memiliki batas dan perilaku yang ditentukan platform; area yang terlalu sempit dapat membuat iklan jarang tampil atau tidak memenuhi kriteria. Mulailah dari area yang realistis untuk dijangkau pelanggan, lalu evaluasi laporan lokasi dan kualitas hasilnya.</p>
          <p>Performance Max dapat dipertimbangkan jika tujuan, aset, pengukuran, dan kesiapan akun mendukung penggunaan beberapa inventori Google. Namun, jangan memilihnya hanya karena namanya terdengar lebih canggih. Untuk pengujian awal, struktur yang sederhana dan mudah dievaluasi sering lebih membantu pemilik usaha memahami apa yang sedang dibeli.</p>
        </ArticleSection>

        <ArticleSection title="5. Ukur tindakan yang dekat dengan transaksi">
          <p>Jumlah tayangan dan klik hanya menjelaskan sebagian perjalanan pelanggan. Untuk restoran, tindakan yang lebih dekat dengan hasil bisnis bisa berupa panggilan telepon, permintaan petunjuk arah, kunjungan ke halaman menu, klik reservasi, atau pesan yang benar-benar masuk. Pilih indikator yang bisa dicatat dan diverifikasi oleh tim.</p>
          <p>Jika reservasi dilakukan melalui WhatsApp, misalnya, catat sumber pertanyaan dan apakah pertanyaan berubah menjadi reservasi serta kunjungan. Jika tujuan kampanye adalah kunjungan langsung, gunakan data tindakan lokal yang tersedia dan bandingkan dengan catatan operasional. Jangan menyamakan klik tombol arah dengan kunjungan yang pasti terjadi.</p>
          <p>Google menyarankan pengiklan memeriksa pemasangan tag dan konfigurasi conversion action serta menguji alur konversi. Artinya, tracking perlu diuji sebelum hasil kampanye dipakai untuk mengambil keputusan anggaran. Jika event tercatat ganda atau tidak mencerminkan tindakan nyata, laporan bisa menyesatkan.</p>
        </ArticleSection>

        <ArticleSection title="6. Kapan sebaiknya menunda Google Ads?">
          <ul className="list-disc space-y-3 pl-6">
            <li>Menu, harga, lokasi, atau jam buka belum jelas dan sering berubah.</li>
            <li>Belum ada gambaran margin kontribusi atau batas biaya akuisisi yang masuk akal.</li>
            <li>Bisnis belum bisa menjawab telepon, pesan, atau reservasi secara konsisten.</li>
            <li>Belum ada permintaan yang cukup jelas untuk ditargetkan, atau penawaran belum terbukti menarik.</li>
            <li>Tracking belum bisa membedakan klik, leads, reservasi, dan transaksi aktual.</li>
          </ul>
          <p>Menunda bukan berarti tidak boleh beriklan. Itu berarti mengurangi risiko membayar trafik sebelum bisnis siap mengubahnya menjadi pelanggan.</p>
        </ArticleSection>

        <ArticleSection title="Checklist sebelum mengaktifkan kampanye">
          <ul className="list-disc space-y-3 pl-6">
            <li>Tujuan utama dipilih: panggilan, reservasi, petunjuk arah, pesanan, atau kunjungan website.</li>
            <li>Area target sesuai jarak tempuh dan kebiasaan pelanggan.</li>
            <li>Menu, harga, jam buka, alamat, dan kontak sudah diperbarui.</li>
            <li>Margin kontribusi dan batas biaya akuisisi sudah dihitung.</li>
            <li>Tim punya proses untuk menangani permintaan yang masuk.</li>
            <li>Tracking diuji dan hasilnya bisa dibandingkan dengan catatan bisnis.</li>
            <li>Periode uji dan aturan evaluasi disepakati sebelum anggaran dinaikkan.</li>
          </ul>
        </ArticleSection>

        <section className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Kesimpulan</p>
          <h2 className="mt-3 text-2xl font-extrabold leading-tight text-slate-950">Iklan yang layak dimulai dari kesiapan bisnis, bukan dari tombol “Promosikan”.</h2>
          <p className="mt-4 text-base leading-8 text-slate-700">Google Ads bisa menjadi kanal akuisisi yang relevan untuk restoran dan coffee shop ketika permintaan pencarian sesuai, unit economics masuk akal, operasional siap, dan hasil dapat diukur. Mulai dari pengujian terarah, baca kualitas permintaan yang masuk, lalu putuskan apakah anggaran perlu dipertahankan, diperbaiki, atau dihentikan.</p>
          <a href="/layanan/digital-advertising/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700">Pelajari layanan Digital Advertising <ArrowUpRight className="h-4 w-4"/></a>
        </section>

        <section className="mt-12 border-t border-slate-200 pt-8">
          <h2 className="text-lg font-bold text-slate-950">Referensi resmi</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">{sourceLinks.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="font-medium text-blue-700 underline decoration-blue-200 underline-offset-4 hover:text-blue-900">{source.label}</a></li>)}</ul>
          <p className="mt-6 text-xs leading-6 text-slate-500">Artikel ini bersifat edukatif. Rekomendasi kampanye, ketersediaan fitur, dan hasil aktual bergantung pada kondisi bisnis, kebijakan platform, serta konfigurasi akun.</p>
        </section>
      </article>
    </main>
    <footer className="border-t border-slate-200 bg-slate-50 py-8"><div className="mx-auto flex max-w-4xl flex-col gap-3 px-5 text-sm text-slate-500 sm:px-7 sm:flex-row sm:items-center sm:justify-between"><a href="/" className="font-extrabold text-slate-900">KetemuTerus</a><a href="/layanan/digital-advertising/" className="font-semibold text-blue-700">Konsultasi Digital Advertising</a></div></footer>
  </div>;
}

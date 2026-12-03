import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3, Search } from "lucide-react";

export const restaurantGoogleAdsArticleMetadata = {
  "path": "/insight/google-ads-untuk-restoran-dan-coffee-shop/",
  "url": "https://www.ketemuterus.biz.id/insight/google-ads-untuk-restoran-dan-coffee-shop/",
  "title": "Google Ads untuk Restoran & Coffee Shop: Perlu Nggak? | KetemuTerus",
  "description": "Kapan restoran dan coffee shop perlu memakai Google Ads? Kenali tanda bisnis siap beriklan, hal yang perlu dihitung, dan kesalahan yang sebaiknya dihindari.",
  "headline": "Restoran dan Coffee Shop Perlu Pasang Google Ads Nggak, Sih?",
  "date": "2026-12-02"
} as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mt-10">
    <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{title}</h2>
    <div className="article-copy mt-4 space-y-4 text-base leading-7 text-slate-700">{children}</div>
  </section>;
}

export default function RestaurantGoogleAdsArticlePage() {
  return <div className="min-h-screen bg-white font-sans text-slate-800 antialiased">
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-7 lg:px-8">
        <a href="/" className="text-xl font-extrabold tracking-tight text-slate-950">KetemuTerus</a>
        <a href="/layanan/digital-advertising/" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800"><ArrowLeft className="h-4 w-4"/> Layanan Digital Advertising</a>
      </div>
    </header>
    <main className="mx-auto max-w-3xl px-5 pb-20 pt-10 sm:px-7 sm:pt-14">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500"><a href="/" className="hover:text-blue-700">Beranda</a><span className="mx-2">/</span><a href="/insight/" className="hover:text-blue-700">Insight</a><span className="mx-2">/</span><span className="font-medium text-slate-700">Google Ads untuk F&B</span></nav>
      <article>
        <header className="mt-8 border-b border-slate-200 pb-8">
          <p className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-blue-700"><Search className="h-3.5 w-3.5"/> Insight bisnis F&B</p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-[-0.04em] text-slate-950 sm:text-5xl">{restaurantGoogleAdsArticleMetadata.headline}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">Lagi kepikiran pasang Google Ads untuk restoran atau coffee shop? Sebelum keluar uang untuk iklan, cek dulu apakah bisnisnya memang sudah siap dan apa yang ingin dicapai.</p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500"><span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4"/>2 Desember 2026</span><span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4"/>3 menit baca</span></div>
        </header>

        <div className="mt-8 rounded-2xl bg-blue-50 p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">Jawaban singkat</p>
          <p className="mt-2 text-lg font-semibold leading-7 text-slate-900">Google Ads layak dicoba kalau orang memang mencari produk atau tempat seperti milikmu, bisnis siap menerima pelanggan, dan hasil iklannya bisa diukur.</p>
        </div>

        <Section title="1. Apakah calon pelanggan sedang mencarimu?">
          <p>Bayangkan seseorang mengetik “coffee shop dekat sini”, “restoran keluarga di Kemang”, atau “tempat brunch Jakarta Selatan”. Orang itu kemungkinan sedang punya kebutuhan dan mencari pilihan.</p>
          <p>Di momen seperti ini, iklan Google Search bisa membantu bisnismu tampil di hasil pencarian. Tapi kata kuncinya harus cocok. Kalau coffee shop-mu di Depok dikenal dengan kopi susu dan tempat untuk bekerja, misalnya, pencarian seputar coffee shop di Depok atau tempat ngopi untuk kerja lebih masuk akal daripada membayar klik dari orang yang mencari restoran keluarga di Kemang.</p>
          <p>Intinya, pilih pencarian yang sesuai dengan menu, lokasi, dan alasan pelanggan datang ke tempatmu. Tidak perlu mengejar semua kata kunci.</p>
        </Section>

        <Section title="2. Jangan tertipu angka omzet">
          <p>Misalnya satu pesanan bernilai Rp100.000. Setelah dikurangi bahan baku dan biaya variabel, uang yang tersisa untuk menutup biaya lain ternyata hanya Rp45.000.</p>
          <p>Jadi, biaya iklan Rp50.000 untuk mendapatkan pesanan itu belum tentu masuk akal, meskipun omzetnya Rp100.000. Hitung uang yang benar-benar tersisa dari pesanan, lalu tentukan batas biaya yang sanggup dikeluarkan untuk mendapatkan pelanggan.</p>
          <p>Angka di atas hanya contoh sederhana, bukan patokan semua restoran. Setiap bisnis punya struktur biaya berbeda.</p>
        </Section>

        <Section title="3. Toko sudah siap menerima pelanggan?">
          <p>Iklan bisa membuat lebih banyak orang menelepon, mengirim chat, meminta petunjuk arah, atau membuka website. Tapi kalau nomor WhatsApp tidak aktif, jam buka di Google salah, menu belum diperbarui, atau staf kewalahan menjawab reservasi, peluang itu bisa terlewat.</p>
          <p>Sebelum mulai, cek lagi alamat, jam operasional, menu, harga, foto, dan nomor kontak. Pastikan juga ada orang yang bertugas menjawab pertanyaan dan menangani reservasi. Hal-hal sederhana ini sering luput saat pemilik bisnis terlalu fokus mengatur budget iklan.</p>
        </Section>

        <Section title="Kapan sebaiknya jangan pasang iklan dulu?">
          <ul className="list-disc space-y-2 pl-6">
            <li>Informasi lokasi, menu, dan jam buka masih belum benar.</li>
            <li>Belum tahu berapa keuntungan yang tersisa dari setiap pesanan.</li>
            <li>Belum siap menangani telepon, chat, atau reservasi tambahan.</li>
            <li>Belum punya cara untuk mengetahui apakah iklan menghasilkan pelanggan sungguhan.</li>
          </ul>
          <p>Bereskan yang mendasar lebih dulu. Menambah jumlah orang yang melihat bisnis belum tentu membantu kalau informasi yang mereka temukan keliru atau tim belum siap melayani.</p>
        </Section>

        <section className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Sebelum mulai</p>
          <h2 className="mt-3 text-2xl font-extrabold leading-tight text-slate-950">Mulai dari tes kecil. Ukur hasilnya. Baru tambah budget.</h2>
          <p className="mt-3 text-base leading-7 text-slate-700">Jangan berhenti di angka klik. Catat juga berapa orang yang menelepon, chat, membuat reservasi, atau benar-benar memesan. Interaksi iklan belum otomatis berarti ada pelanggan yang datang. Supaya penilaiannya lebih masuk akal, siapkan pencatatan atau tracking yang bisa menghubungkan iklan dengan hasil bisnis.</p>
          <a href="/layanan/digital-advertising/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700">Lihat layanan Digital Advertising <ArrowUpRight className="h-4 w-4"/></a>
        </section>

        <section className="mt-10 border-t border-slate-200 pt-7">
          <h2 className="text-base font-bold text-slate-950">Mau cek panduan resminya?</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
            <li><a href="https://business.google.com/us/google-ads/how-ads-work/" target="_blank" rel="noreferrer" className="text-blue-700 underline underline-offset-4">Cara kerja Google Ads</a></li>
            <li><a href="https://support.google.com/google-ads/answer/1722043?hl=id" target="_blank" rel="noreferrer" className="text-blue-700 underline underline-offset-4">Penargetan lokasi Google Ads</a></li>
            <li><a href="https://support.google.com/google-ads/answer/2404182?hl=id" target="_blank" rel="noreferrer" className="text-blue-700 underline underline-offset-4">Location assets</a></li>
          </ul>
          <p className="mt-5 text-xs leading-5 text-slate-500">Contoh dalam artikel ini bersifat ilustratif. Hasil iklan bergantung pada lokasi, penawaran, persaingan, pengaturan kampanye, dan kesiapan operasional bisnis.</p>
        </section>
      </article>
    </main>
    <footer className="border-t border-slate-200 bg-slate-50 py-8"><div className="mx-auto flex max-w-3xl flex-col gap-3 px-5 text-sm text-slate-500 sm:px-7 sm:flex-row sm:items-center sm:justify-between"><a href="/" className="font-extrabold text-slate-900">KetemuTerus</a><a href="/layanan/digital-advertising/" className="font-semibold text-blue-700">Konsultasi Digital Advertising</a></div></footer>
  </div>;
}

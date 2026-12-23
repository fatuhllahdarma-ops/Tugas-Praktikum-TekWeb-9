import { Link } from 'react-router-dom';

function About() {
  const pillars = [
    {
      num: '01',
      title: 'Katalog Lengkap & Terbaru',
      desc: 'Menampilkan film rilisan 10 tahun terakhir (2016–2026) langsung dari TMDB Public API lengkap dengan poster, rating, dan sinopsis Bahasa Indonesia.'
    },
    {
      num: '02',
      title: 'Navigasi Cepat Tanpa Reload',
      desc: 'Dibangun sebagai Single Page Application (SPA) menggunakan React Router DOM dengan nested layout, NavLink aktif, dan halaman detail dinamis berbasis URL params.'
    },
    {
      num: '03',
      title: 'Pencarian & Filter Semua Genre',
      desc: 'Dirancang dengan estetika dark mode hijau sinematik yang nyaman di mata, lengkap dengan pencarian instan, filter genre langsung dari server, dan fitur muat lebih banyak.'
    }
  ];

  return (
    <div>
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 mb-5">
          Tentang Nonton's
        </span>
        <h1 className="text-4xl sm:text-6xl font-black text-white leading-tight doom-text-glow">
          Cara baru menemukan cerita terbaik untuk ditonton.
        </h1>
        <p className="mt-6 text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
          Nonton's adalah platform eksplorasi katalog film berbasis web yang menghadirkan
          pengalaman kurasi sinematik, cepat, dan mudah diakses di mana saja.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((item) => (
          <div
            key={item.num}
            className="p-7 rounded-2xl bg-[#07130e] border border-emerald-900/50 hover:border-emerald-400/50 transition"
          >
            <span className="text-3xl font-black text-emerald-500/60">{item.num}</span>
            <h2 className="text-xl font-bold text-white mt-3">{item.title}</h2>
            <p className="text-sm text-zinc-400 mt-3 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="max-w-5xl mx-auto px-6 mt-12">
        <div className="p-8 sm:p-10 rounded-2xl bg-linear-to-br from-[#071710] to-[#030806] border border-emerald-800/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Di Balik Proyek Ini</h2>
            <p className="text-zinc-300 mt-2 max-w-xl leading-relaxed">
              Website ini dibuat sebagai tugas <strong>Praktikum 9 Teknologi Web</strong> (Routing
              dan Navigasi di React) dengan memanfaatkan React + Vite, Tailwind CSS v4, React Router
              DOM, dan <span className="text-emerald-300">TMDB API</span>.
            </p>
            <p className="text-sm text-emerald-400 mt-3 font-medium">
              Muhamad Patullah Darmawansyah • NIM 2511016038 • Sistem Informasi UAD
            </p>
          </div>

          <Link
            to="/shows"
            className="shrink-0 px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold transition doom-glow"
          >
            Mulai Jelajahi
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;

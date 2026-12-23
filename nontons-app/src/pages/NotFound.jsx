import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="max-w-xl mx-auto px-6 py-28 text-center">
      <h1 className="text-8xl font-black text-emerald-500/30 doom-text-glow">404</h1>
      <h2 className="text-2xl font-bold text-white mt-2">Halaman Tidak Ditemukan</h2>
      <p className="text-zinc-400 mt-3 mb-8">
        Rute yang kamu tuju tidak tersedia di Nonton's. Kembali ke beranda untuk menjelajahi katalog.
      </p>
      <Link
        to="/"
        className="inline-block px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold transition doom-glow"
      >
        Kembali ke Home
      </Link>
    </section>
  );
}

export default NotFound;

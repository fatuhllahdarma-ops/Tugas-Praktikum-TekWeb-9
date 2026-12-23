import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="border-t border-emerald-900/40 bg-[#020504] mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-400">
        <div>
          <p className="font-bold text-white text-base">
            Nonton<span className="text-emerald-400">'s</span>
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            Platform katalog film — Praktikum 9 Teknologi Web.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-emerald-400 transition">Home</Link>
          <Link to="/shows" className="hover:text-emerald-400 transition">Katalog</Link>
          <Link to="/about" className="hover:text-emerald-400 transition">Tentang</Link>
        </div>

        <p className="text-xs text-zinc-500 text-center md:text-right">
          Data & gambar film disediakan oleh{' '}
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noreferrer"
            className="text-emerald-400 hover:underline"
          >
            TMDB API
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;

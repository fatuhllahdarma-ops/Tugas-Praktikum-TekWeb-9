import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { GENRE_LABELS } from '../utils/genres';
import { getLocalMovieById } from '../utils/localMovies';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const STATUS_ID = {
  Released: 'Sudah Rilis',
  'Post Production': 'Pasca Produksi',
  'In Production': 'Dalam Produksi',
  Planned: 'Direncanakan',
};

function ShowDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);

    if (!API_KEY) {
      setMovie(getLocalMovieById(id));
      setError(!getLocalMovieById(id));
      setLoading(false);
      return;
    }

    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=id-ID`)
      .then((res) => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then((data) => {
        setMovie(data);
        setLoading(false);
      })
      .catch(() => {
        const fallbackMovie = getLocalMovieById(id);
        setMovie(fallbackMovie);
        setError(!fallbackMovie);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <LoadingSpinner text="Membuka detail film..." />;

  if (error || !movie) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Judul tidak ditemukan</h2>
        <p className="text-zinc-400 mb-6">Film dengan ID "{id}" tidak tersedia di katalog.</p>
        <button
          onClick={() => navigate('/shows')}
          className="px-6 py-2.5 rounded-lg bg-emerald-500 text-black font-bold hover:bg-emerald-400 transition cursor-pointer"
        >
          Kembali ke Katalog
        </button>
      </div>
    );
  }

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://placehold.co/400x600/071710/34d399?text=No+Poster';

  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <p className="text-sm text-zinc-400 mb-6">
        <Link to="/" className="hover:text-emerald-400 transition">Home</Link>
        {' / '}
        <Link to="/shows" className="hover:text-emerald-400 transition">Katalog</Link>
        {' / '}
        <span className="text-emerald-300">{movie.title}</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-[#06110c]/90 border border-emerald-900/50 rounded-2xl p-6 sm:p-8 doom-glow">
        <div className="md:col-span-4">
          <img
            src={poster}
            alt={movie.title}
            className="w-full rounded-xl object-cover shadow-2xl border border-emerald-900/50"
          />
        </div>

        <div className="md:col-span-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/35"
                >
                  {GENRE_LABELS[genre.id] || genre.name}
                </span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white doom-text-glow">
              {movie.original_title}
            </h1>
            {movie.tagline && (
              <p className="text-emerald-300/80 italic mt-2">"{movie.tagline}"</p>
            )}

            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-zinc-300">
              <span className="text-emerald-400 font-bold text-base">
                ★ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'} / 10
              </span>
              <span>•</span>
              <span>Rilis: {movie.release_date || '—'}</span>
              <span>•</span>
              <span>{movie.runtime ? `${movie.runtime} menit` : 'Durasi variatif'}</span>
              <span>•</span>
              <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-200 text-xs">
                {STATUS_ID[movie.status] || movie.status}
              </span>
            </div>

            <h2 className="text-lg font-bold text-emerald-300 mt-8 mb-2">Sinopsis</h2>
            <p className="text-zinc-300 leading-relaxed">
              {movie.overview || 'Belum ada sinopsis berbahasa Indonesia untuk film ini.'}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8 text-sm">
              <div className="p-3 rounded-xl bg-black/40 border border-emerald-900/40">
                <p className="text-zinc-500 text-xs">Bahasa Asli</p>
                <p className="text-white font-semibold mt-1 uppercase">
                  {movie.original_language || '—'}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-emerald-900/40">
                <p className="text-zinc-500 text-xs">Studio Produksi</p>
                <p className="text-white font-semibold mt-1 line-clamp-1">
                  {movie.production_companies?.[0]?.name || '—'}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-emerald-900/40">
                <p className="text-zinc-500 text-xs">Jumlah Suara</p>
                <p className="text-white font-semibold mt-1">
                  {movie.vote_count?.toLocaleString('id-ID') || 0} ulasan
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-2.5 rounded-lg bg-white/10 hover:bg-emerald-500/20 border border-emerald-500/40 text-white font-semibold transition cursor-pointer"
            >
              ← Kembali
            </button>
            {movie.homepage && (
              <a
                href={movie.homepage}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold transition"
              >
                Situs Resmi ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShowDetail;

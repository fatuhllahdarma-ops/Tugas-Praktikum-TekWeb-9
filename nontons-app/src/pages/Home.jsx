import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ShowCard from '../components/ShowCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { GENRE_LABELS } from '../utils/genres';
import { getLocalGenreMap, getLocalMovies } from '../utils/localMovies';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function Home() {
  const [trending, setTrending] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [genreMap, setGenreMap] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_KEY) {
      setGenreMap(getLocalGenreMap());
      const fallbackMovies = getLocalMovies();
      setFeatured(fallbackMovies[0] || null);
      setTrending(fallbackMovies.slice(1, 6));
      setLoading(false);
      return;
    }

    const moviesUrl = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=id-ID&sort_by=popularity.desc&primary_release_date.gte=2016-01-01`;
    const genresUrl = `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=id-ID`;

    Promise.all([
      fetch(moviesUrl).then((res) => res.json()),
      fetch(genresUrl).then((res) => res.json()),
    ])
      .then(([moviesData, genresData]) => {
        const map = {};
        genresData.genres?.forEach((g) => {
          map[g.id] = GENRE_LABELS[g.id] || g.name;
        });
        setGenreMap(map);

        const validMovies = (moviesData.results || []).filter(
          (m) => m.overview && m.poster_path && m.backdrop_path
        );

        setFeatured(validMovies[0] || null);
        setTrending(validMovies.slice(1, 6));
        setLoading(false);
      })
      .catch(() => {
        setGenreMap(getLocalGenreMap());
        const fallbackMovies = getLocalMovies();
        setFeatured(fallbackMovies[0] || null);
        setTrending(fallbackMovies.slice(1, 6));
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      {featured && (
        <section className="relative min-h-[72vh] flex items-end overflow-hidden border-b border-emerald-900/40">
          <img
            src={`https://image.tmdb.org/t/p/original${featured.backdrop_path}`}
            alt={featured.original_title}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#030806] via-[#030806]/65 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-r from-[#030806] via-[#030806]/75 to-emerald-950/30" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 w-full">
            <span className="inline-block px-3 py-1 mb-4 rounded-full text-xs font-semibold tracking-widest uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-500/40">
              Sorotan Pilihan • Nonton's
            </span>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white doom-text-glow max-w-2xl">
              {featured.original_title}
            </h1>
            <p className="mt-4 text-zinc-300 max-w-xl line-clamp-3 leading-relaxed">
              {featured.overview}
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-zinc-300">
              <span className="text-emerald-400 font-bold">
                ★ {featured.vote_average?.toFixed(1)}
              </span>
              <span>•</span>
              <span>
                {featured.genre_ids?.map((id) => genreMap[id]).filter(Boolean).join(', ')}
              </span>
              <span>•</span>
              <span>{featured.release_date?.slice(0, 4)}</span>
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              <Link
                to={`/shows/${featured.id}`}
                className="px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold transition doom-glow"
              >
                Lihat Detail
              </Link>
              <Link
                to="/shows"
                className="px-6 py-3 rounded-lg bg-white/10 hover:bg-emerald-500/15 border border-emerald-500/40 text-white font-semibold transition backdrop-blur-sm"
              >
                Jelajahi Katalog
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-6 mt-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Sedang Viral & Populer</h2>
            <p className="text-sm text-zinc-400">Film rilisan 10 tahun terakhir dari TMDB API</p>
          </div>
          <Link to="/shows" className="text-sm text-emerald-400 hover:underline font-medium">
            Lihat Semua →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {trending.map((show) => (
            <ShowCard key={show.id} show={show} genreMap={genreMap} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;

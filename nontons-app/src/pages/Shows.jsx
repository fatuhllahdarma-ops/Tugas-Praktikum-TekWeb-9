import { useEffect, useState } from 'react';
import ShowCard from '../components/ShowCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { GENRE_LABELS } from '../utils/genres';
import { getLocalGenres, getLocalGenreMap, getLocalMovies } from '../utils/localMovies';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function Shows() {
  const [shows, setShows] = useState([]);
  const [genres, setGenres] = useState([]);
  const [genreMap, setGenreMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Semua');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    if (!API_KEY) {
      setGenres(getLocalGenres());
      setGenreMap(getLocalGenreMap());
      return;
    }

    fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=id-ID`)
      .then((res) => {
        if (!res.ok) throw new Error('Periksa kembali VITE_TMDB_API_KEY di file .env');
        return res.json();
      })
      .then((data) => {
        const listGenres = (data.genres || []).map((g) => ({
          id: g.id,
          name: GENRE_LABELS[g.id] || g.name,
        }));
        const map = {};
        listGenres.forEach((g) => {
          map[g.id] = g.name;
        });
        setGenres(listGenres);
        setGenreMap(map);
      })
      .catch(() => {
        setGenres(getLocalGenres());
        setGenreMap(getLocalGenreMap());
      });
  }, []);

  useEffect(() => {
    const isLoadMore = page > 1;
    if (isLoadMore) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }
    setError(null);

    const timer = setTimeout(() => {
      if (!API_KEY) {
        const localMovies = getLocalMovies();
        const searchText = search.trim().toLowerCase();
        let fallbackMovies = localMovies;

        if (searchText) {
          fallbackMovies = fallbackMovies.filter((movie) =>
            (movie.title || '').toLowerCase().includes(searchText)
          );
        }
        if (selectedGenre !== 'Semua') {
          fallbackMovies = fallbackMovies.filter((movie) =>
            movie.genre_ids?.includes(Number(selectedGenre))
          );
        }

        setTotalPages(1);
        setShows(fallbackMovies);
        setLoading(false);
        setLoadingMore(false);
        return;
      }

      let url = '';
      if (search.trim()) {
        url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=id-ID&query=${encodeURIComponent(
          search.trim()
        )}&page=${page}`;
      } else {
        const genreQuery =
          selectedGenre !== 'Semua' ? `&with_genres=${selectedGenre}` : '';
        url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=id-ID&sort_by=popularity.desc&primary_release_date.gte=2016-01-01${genreQuery}&page=${page}`;
      }

      fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error('Gagal memuat data dari TMDB API');
          return res.json();
        })
        .then((data) => {
          const validMovies = (data.results || []).filter((m) => m.poster_path);

          const finalMovies =
            search.trim() && selectedGenre !== 'Semua'
              ? validMovies.filter((m) =>
                  m.genre_ids?.includes(Number(selectedGenre))
                )
              : validMovies;

          setTotalPages(data.total_pages || 1);
          setShows((prev) => {
            if (!isLoadMore) return finalMovies;
            const existingIds = new Set(prev.map((item) => item.id));
            return [...prev, ...finalMovies.filter((item) => !existingIds.has(item.id))];
          });
          setLoading(false);
          setLoadingMore(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
          setLoadingMore(false);
        });
    }, 350);

    return () => clearTimeout(timer);
  }, [search, selectedGenre, page]);

  const handleGenreChange = (e) => {
    setSelectedGenre(e.target.value);
    setPage(1);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleReset = () => {
    setSearch('');
    setSelectedGenre('Semua');
    setPage(1);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-black text-white doom-text-glow">
          Katalog Nonton<span className="text-emerald-400">'s</span>
        </h1>
        <p className="text-zinc-400 mt-2">
          Semua genre lengkap dari TMDB API (rilisan 2016–2026). Menampilkan {shows.length} judul.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="Cari judul film apa saja..."
          className="flex-1 px-4 py-3 rounded-xl bg-[#07130e] border border-emerald-900/60 text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-400 transition"
        />

        <select
          value={selectedGenre}
          onChange={handleGenreChange}
          className="px-4 py-3 rounded-xl bg-[#07130e] border border-emerald-900/60 text-white focus:outline-none focus:border-emerald-400 transition md:w-60"
        >
          <option value="Semua" className="bg-[#07130e]">
            Genre: Semua
          </option>
          {genres.map((g) => (
            <option key={g.id} value={g.id} className="bg-[#07130e]">
              {g.name}
            </option>
          ))}
        </select>
      </div>

      {error ? (
        <div className="max-w-xl mx-auto px-6 py-24 text-center">
          <p className="text-red-400 font-semibold">{error}</p>
        </div>
      ) : loading ? (
        <LoadingSpinner text="Mengambil film sesuai pilihanmu..." />
      ) : shows.length === 0 ? (
        <div className="text-center py-20 bg-[#07130e] border border-emerald-900/40 rounded-2xl">
          <p className="text-zinc-400">Tidak ada judul yang cocok dengan pencarianmu.</p>
          <button
            onClick={handleReset}
            className="mt-4 px-5 py-2 rounded-lg bg-emerald-500 text-black font-semibold hover:bg-emerald-400 transition cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {shows.map((show) => (
              <ShowCard key={show.id} show={show} genreMap={genreMap} />
            ))}
          </div>

          {page < totalPages && (
            <div className="flex justify-center mt-12">
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={loadingMore}
                className="px-8 py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 hover:text-black border border-emerald-500/50 text-emerald-300 font-bold transition cursor-pointer disabled:opacity-50"
              >
                {loadingMore ? 'Memuat film lainnya...' : 'Muat Lebih Banyak'}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Shows;

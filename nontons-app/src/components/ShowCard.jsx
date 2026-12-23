import { Link } from 'react-router-dom';

function ShowCard({ show, genreMap = {} }) {
  const image = show.poster_path
    ? `https://image.tmdb.org/t/p/w500${show.poster_path}`
    : 'https://placehold.co/300x450/071710/34d399?text=No+Poster';
  const rating = show.vote_average ? show.vote_average.toFixed(1) : 'N/A';

  return (
    <Link
      to={`/shows/${show.id}`}
      className="group relative bg-[#07130e] border border-emerald-900/40 rounded-xl overflow-hidden hover:border-emerald-400/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(16,185,129,0.18)] flex flex-col"
    >
      <div className="relative aspect-2/3 overflow-hidden bg-zinc-950">
        <img
          src={image}
          alt={show.original_title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#07130e] via-transparent to-transparent opacity-80" />
        <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/75 border border-emerald-500/40 text-emerald-300 text-xs font-bold backdrop-blur-sm">
          ★ {rating}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-bold text-white group-hover:text-emerald-300 transition line-clamp-1">
            {show.title}
          </h3>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {(show.genre_ids?.length ? show.genre_ids.slice(0, 2) : []).map((id) => (
              <span
                key={id}
                className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25"
              >
                {genreMap[id] || 'Film'}
              </span>
            ))}
          </div>
        </div>

        <p className="text-xs text-zinc-500 mt-3">
          {show.release_date ? show.release_date.slice(0, 4) : '—'} • Film
        </p>
      </div>
    </Link>
  );
}

export default ShowCard;

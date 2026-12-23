import { NavLink } from 'react-router-dom';

function Navbar() {
  const navClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'text-emerald-400 bg-emerald-500/15 border border-emerald-500/40 doom-glow'
        : 'text-zinc-300 hover:text-emerald-300 hover:bg-white/5 border border-transparent'
    }`;

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#030806]/85 border-b border-emerald-900/50">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 group">
          <span className="w-8 h-8 p-1 rounded-lg bg-white flex items-center justify-center doom-glow">
            <img src="/logo-nontons.png" alt="Nonton's" className="w-full h-full object-contain" />
          </span>
          <span className="text-xl font-extrabold tracking-wide text-white group-hover:text-emerald-400 transition">
            Nonton<span className="text-emerald-400">'s</span>
          </span>
        </NavLink>

        <div className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/shows" className={navClass}>Katalog</NavLink>
          <NavLink to="/about" className={navClass}>Tentang</NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

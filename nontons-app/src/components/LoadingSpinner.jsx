function LoadingSpinner({ text = 'Memuat data sinematik...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <div className="w-12 h-12 rounded-full border-4 border-emerald-950 border-t-emerald-400 animate-spin doom-glow" />
      <p className="text-sm text-emerald-300/80 tracking-wide">{text}</p>
    </div>
  );
}

export default LoadingSpinner;

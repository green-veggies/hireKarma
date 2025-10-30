export default function Footer() {
  return (
    <footer className="py-12 border-t border-slate-800 mt-20">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded bg-blue-600" />
          <span className="text-slate-200 font-semibold">HireKarma</span>
        </div>
        <div className="text-slate-400 text-sm">© 2025 HireKarma. All rights reserved.</div>
        <div className="flex items-center gap-3 text-slate-400">
          <a href="#" className="hover:text-slate-200">Tw</a>
          <a href="#" className="hover:text-slate-200">Li</a>
          <a href="#" className="hover:text-slate-200">Gh</a>
        </div>
      </div>
    </footer>
  );
}
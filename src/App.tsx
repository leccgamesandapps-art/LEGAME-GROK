export default function App() {
  return (
    <div className="fixed inset-0 bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-lg space-y-6">
        <h1 className="text-4xl font-bold tracking-tight">LEFPS</h1>
        <p className="text-lg text-slate-300">LEGAME — Pure Grok Remake</p>
        <p className="text-sm text-slate-400">
          Official production domain is live.<br />
          Full game source is being restored to this repository.
        </p>
        <div className="pt-4 text-xs text-slate-500 space-y-1">
          <p>GitHub: leccgamesandapps-art/LEGAME-GROK</p>
          <p>Domain: official-legame-fps.vercel.app</p>
          <p>SMTP: Configured</p>
        </div>
        <p className="text-amber-400/80 text-sm mt-8">
          Full 3D FPS + multiplayer + accounts will appear here once the complete source is pushed.
        </p>
      </div>
    </div>
  );
}

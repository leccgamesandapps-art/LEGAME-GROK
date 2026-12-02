import { useState } from 'react';

const MODES = [
  { id: 'tdm', name: 'Team Deathmatch', desc: 'Alpha vs Bravo squad combat' },
  { id: 'dm', name: 'Deathmatch', desc: 'Every operator for themselves' },
  { id: 'ctf', name: 'Capture the Flag', desc: 'Seize the enemy tactical flag' },
  { id: 'bomb', name: 'Bomb Defusal', desc: 'Plant or defuse the C4 charge' },
  { id: 'zombie', name: 'Zombie Survival', desc: 'Hold against infected waves' },
  { id: 'bot_match', name: 'Offline Bot Match', desc: 'Tactical AI skirmish' },
];

const WEAPONS_PREVIEW = [
  'VX-47 Tactical', 'MK-18 Striker', 'Viper-9 SMG', 'Breacher-12',
  'Longbow .338', 'Titan-249 LMG', 'P-19 Sidearm', 'Combat Karambit'
];

export default function App() {
  const [selected, setSelected] = useState('tdm');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
      <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center font-black text-black text-lg">
            LE
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight">LEFPS</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest">LEGAME · Pure Grok Remake</p>
          </div>
        </div>
        <div className="text-xs text-slate-500">official-legame-fps.vercel.app</div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-4xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-3">
            LEFPS is being rebuilt
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
            Pure Grok remake. No Gemini code. Firebase kept for Google login.<br />
            Full 3D tactical FPS with offline bots, LAN, multiplayer, accounts & SMTP.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full mb-8">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelected(m.id)}
              className={`p-4 rounded-xl border text-left transition ${
                selected === m.id
                  ? 'border-amber-500 bg-amber-500/10'
                  : 'border-white/10 bg-white/5 hover:border-white/20'
              }`}
            >
              <div className="font-semibold text-sm">{m.name}</div>
              <div className="text-xs text-slate-400 mt-1">{m.desc}</div>
            </button>
          ))}
        </div>

        <div className="w-full grid md:grid-cols-2 gap-4 mb-8">
          <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-left">
            <h3 className="text-sm font-semibold text-amber-400 mb-3">Weapons Restored</h3>
            <div className="flex flex-wrap gap-2">
              {WEAPONS_PREVIEW.map((w) => (
                <span key={w} className="text-xs px-2 py-1 rounded bg-white/10 text-slate-300">{w}</span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-left space-y-2">
            <h3 className="text-sm font-semibold text-amber-400 mb-2">System Status</h3>
            <div className="flex justify-between text-sm"><span className="text-slate-400">GitHub</span><span className="text-emerald-400">Connected</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-400">Vercel</span><span className="text-emerald-400">Live</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-400">SMTP</span><span className="text-emerald-400">Configured</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-400">Firebase</span><span className="text-emerald-400">Kept (Google Login)</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-400">Gemini</span><span className="text-red-400">Removed</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-400">3D Engine</span><span className="text-amber-400">Restoring...</span></div>
          </div>
        </div>

        <p className="text-xs text-slate-500 max-w-lg">
          Full source (fpsEngine, multiplayer WS, LAN host, accounts, HUD, interfaces) continues to be restored in batches from the original cleaned LEGAME-GEMINI project.
        </p>
      </main>

      <footer className="border-t border-white/10 py-4 text-center text-xs text-slate-600">
        LEGAME · LEFPS · Pure Grok Remake · Firebase retained for Google Auth · No Gemini
      </footer>
    </div>
  );
}

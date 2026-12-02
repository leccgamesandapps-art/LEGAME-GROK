import { useState } from 'react';

const MODES = [
  { id: 'tdm', name: 'Team Deathmatch', desc: 'Alpha vs Bravo squad combat' },
  { id: 'dm', name: 'Deathmatch', desc: 'Every operator for themselves' },
  { id: 'ctf', name: 'Capture the Flag', desc: 'Seize the enemy tactical flag' },
  { id: 'bomb', name: 'Bomb Defusal', desc: 'Plant or defuse the C4 charge' },
  { id: 'zombie', name: 'Zombie Survival', desc: 'Hold against infected waves' },
  { id: 'bot_match', name: 'Offline Bot Match', desc: 'Tactical AI skirmish' },
];

export default function App() {
  const [selected, setSelected] = useState('tdm');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center font-black text-black text-lg">
            LE
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight">LEFPS</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest">LEGAME Pure Grok Remake</p>
          </div>
        </div>
        <div className="text-xs text-slate-500">
          official-legame-fps.vercel.app
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-3xl mx-auto">
        <div className="mb-8">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-3">
            LEFPS is being rebuilt
          </h2>
          <p className="text-slate-400 text-lg">
            Pure Grok remake of the original Google AI Studio project.<br />
            No Gemini. Full 3D tactical FPS with offline bots, LAN multiplayer, accounts & SMTP.
          </p>
        </div>

        {/* Mode cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full mb-10">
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

        {/* Status */}
        <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/5 p-5 text-left space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">GitHub</span>
            <span className="text-emerald-400 font-medium">Connected</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Vercel</span>
            <span className="text-emerald-400 font-medium">Deploying</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">SMTP</span>
            <span className="text-emerald-400 font-medium">Configured</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Engine</span>
            <span className="text-amber-400 font-medium">Restoring...</span>
          </div>
          <div className="pt-2 border-t border-white/10 text-xs text-slate-500">
            Full source (3D engine, multiplayer, accounts, LAN) is being pushed in batches from the original LEGAME-GEMINI project.
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10 py-4 text-center text-xs text-slate-600">
        LEGAME · LEFPS · Pure Grok Remake · No Gemini
      </footer>
    </div>
  );
}

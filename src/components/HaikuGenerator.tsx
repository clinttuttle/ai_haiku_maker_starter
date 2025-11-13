import React, { useState } from 'react';

const lineTemplates = [
  (topic: string) => `${topic} drifts softly`,
  (topic: string) => `whispers of ${topic} glow`,
  (topic: string) => `${topic} fades in dusk`
];

export const HaikuGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [haiku, setHaiku] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const generateHaiku = () => {
    if (!topic.trim()) {
      setHaiku(['Enter a topic above', 'then click the button', 'to see a haiku']);
      return;
    }
    setLoading(true);
    // Simulate async call (placeholder for AI API integration)
    setTimeout(() => {
      const lines = lineTemplates.map(t => t(topic.trim()));
      setHaiku(lines);
      setLoading(false);
    }, 400);
  };

  return (
    <main className="flex flex-col items-center gap-6 w-full">
      <div className="flex w-full max-w-xl gap-3">
        <input
          className="flex-1 rounded-md bg-slate-800/60 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-600 p-3 text-slate-100 placeholder-slate-500 shadow-sm"
          placeholder="Enter a topic (e.g. sunrise)"
          value={topic}
          onChange={e => setTopic(e.target.value)}
        />
        <button
          className="px-5 py-3 rounded-md bg-brand-600 hover:bg-brand-500 active:bg-brand-700 font-semibold text-white shadow transition disabled:opacity-60 disabled:cursor-not-allowed"
          onClick={generateHaiku}
          disabled={loading}
        >
          {loading ? 'Generating…' : 'Generate Haiku'}
        </button>
      </div>
      <div className="glass-panel min-h-[140px] w-full max-w-xl p-6 flex items-center justify-center" aria-live="polite">
        {haiku.length > 0 && (
          <pre className="whitespace-pre-line text-lg font-medium leading-relaxed">
            {haiku.join('\n')}
          </pre>
        )}
        {haiku.length === 0 && (
          <span className="text-slate-500 text-sm">Your haiku will appear here…</span>
        )}
      </div>
    </main>
  );
};

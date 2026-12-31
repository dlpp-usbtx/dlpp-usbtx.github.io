import { useEffect, useState } from 'react';
import { profile, chessUsername } from '../data/content';

function formatDisplayLink(social) {
  if (social.handle) return social.handle;
  const cleaned = social.url
    .replace(/^mailto:/, '')
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\/$/, '');

  // Rút gọn một số nền tảng phổ biến thành @username hoặc username
  if (cleaned.startsWith('github.com/')) {
    return '@' + cleaned.replace('github.com/', '').split('/')[0];
  }
  if (cleaned.startsWith('kaggle.com/')) {
    return cleaned.replace('kaggle.com/', '').split('/')[0];
  }
  if (cleaned.startsWith('linkedin.com/in/')) {
    return cleaned.replace('linkedin.com/in/', '').split('/')[0];
  }
  return cleaned;
}

export default function Contact() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!chessUsername) {
      setLoading(false);
      return;
    }

    fetch(`https://api.chess.com/pub/player/${chessUsername}/stats`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const rapid = stats?.chess_rapid?.last?.rating;
  const blitz = stats?.chess_blitz?.last?.rating;
  const bullet = stats?.chess_bullet?.last?.rating;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-serif font-normal tracking-tight text-neutral-900">
        Connect
      </h1>

      <div className="max-w-lg divide-y divide-neutral-200 border-b border-neutral-200">
        {profile.socials.map((s) => (
          <a
            key={s.label}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between py-3.5 group transition-opacity hover:opacity-60"
          >
            <span className="text-neutral-500 text-base">{s.label}</span>
            <span className="text-neutral-900 text-base">
              {formatDisplayLink(s)}
            </span>
          </a>
        ))}

        {chessUsername && (
          <a
            href={`https://www.chess.com/member/${chessUsername}`}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3.5 group transition-opacity hover:opacity-60"
          >
            <span className="text-neutral-500 text-base">Chess.com</span>
            <span className="text-neutral-900 text-base">
              {loading
                ? 'Loading...'
                : stats
                ? `Rapid ${rapid ?? '—'} · Blitz ${blitz ?? '—'} · Bullet ${bullet ?? '—'}`
                : `@${chessUsername}`}
            </span>
          </a>
        )}
      </div>
    </div>
  );
}
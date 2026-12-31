import { cvData } from '../data/content';

export default function Project() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
      <div className="space-y-6">
        {cvData.projects.map((proj, idx) => (
          <div
            key={idx}
            className="space-y-1.5 border-b border-neutral-100 pb-6 last:border-0"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <div className="flex items-baseline gap-3">
                <h2 className="text-xl font-semibold text-neutral-900">
                  {proj.title}
                </h2>
                {proj.url && (
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-blue-700 hover:opacity-70 transition-opacity"
                  >
                    GitHub →
                  </a>
                )}
              </div>
              <span className="text-sm text-neutral-500">{proj.period}</span>
            </div>
            <p className="text-base md:text-lg text-neutral-700 leading-relaxed">
              {proj.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
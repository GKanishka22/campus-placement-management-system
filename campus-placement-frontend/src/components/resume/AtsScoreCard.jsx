const SECTION_ROWS = [
  { key: 'contactScore', label: 'Contact Information' },
  { key: 'educationScore', label: 'Education' },
  { key: 'skillsScore', label: 'Skills' },
  { key: 'projectsScore', label: 'Projects' },
  { key: 'experienceScore', label: 'Experience' },
  { key: 'achievementsScore', label: 'Achievements' },
];

const scoreColor = (score) => {
  if (score >= 70) return 'bg-forest-700';
  if (score >= 40) return 'bg-gold-500';
  return 'bg-danger';
};

const ringColor = (score) => {
  if (score >= 70) return '#1b4332';
  if (score >= 40) return '#c9a227';
  return '#b3261e';
};

const AtsScoreCard = ({ analysis }) => {
  const overall = Number(analysis.atsScore);
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (overall / 100) * circumference;

  return (
    <div className="rounded-xl border border-border bg-paper p-6">
      <div className="flex items-center gap-6 mb-6">
        <svg width="100" height="100" viewBox="0 0 100 100" className="shrink-0">
          <circle cx="50" cy="50" r="42" fill="none" stroke="#e3e0d6" strokeWidth="10" />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke={ringColor(overall)}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 50 50)"
          />
          <text x="50" y="47" textAnchor="middle" fontSize="22" fontWeight="600" fill="#0f1a14">
            {overall}
          </text>
          <text x="50" y="63" textAnchor="middle" fontSize="10" fill="#8a978f">
            / 100
          </text>
        </svg>
        <div>
          <p className="font-display text-lg text-ink mb-1">ATS Score</p>
          <p className="text-sm text-slate-600">
            {overall >= 70
              ? 'Strong — your resume covers the sections recruiters and ATS systems look for.'
              : overall >= 40
              ? 'Decent start — a few sections need more detail.'
              : 'Needs work — several key sections are missing or thin.'}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {SECTION_ROWS.map((row) => {
          const value = Number(analysis[row.key]);
          return (
            <div key={row.key}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600">{row.label}</span>
                <span className="text-ink font-medium">{value}</span>
              </div>
              <div className="h-1.5 rounded-full bg-paper-dim overflow-hidden">
                <div
                  className={`h-full rounded-full ${scoreColor(value)}`}
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AtsScoreCard;

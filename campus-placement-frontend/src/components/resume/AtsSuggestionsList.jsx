import Badge from '../common/Badge';

const AtsSuggestionsList = ({ missingSections, suggestions }) => {
  return (
    <div className="rounded-xl border border-border bg-paper p-6">
      <p className="font-display text-lg text-ink mb-4">Suggestions</p>

      {missingSections?.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400 mb-2">
            Missing or weak sections
          </p>
          <div className="flex flex-wrap gap-2">
            {missingSections.map((section) => (
              <Badge key={section} variant="gold">
                {section}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <ul className="space-y-2.5">
        {suggestions.map((tip, index) => (
          <li key={index} className="flex gap-2.5 text-sm text-slate-600">
            <span className="text-forest-700 mt-0.5">•</span>
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AtsSuggestionsList;

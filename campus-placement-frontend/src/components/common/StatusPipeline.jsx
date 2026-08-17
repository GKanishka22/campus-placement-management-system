import { PIPELINE_STAGES, STATUS_LABELS } from '../../utils/constants';

const StatusPipeline = ({ currentStatus }) => {
  const isRejected = currentStatus === 'REJECTED';
  const currentIndex = PIPELINE_STAGES.indexOf(currentStatus);

  return (
    <div className="flex items-center">
      {PIPELINE_STAGES.map((stage, index) => {
        const isComplete = !isRejected && index <= currentIndex;
        const isCurrent = !isRejected && index === currentIndex;
        const isLast = index === PIPELINE_STAGES.length - 1;

        return (
          <div key={stage} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={`h-3 w-3 rounded-full border-2 shrink-0 ${
                  isRejected
                    ? 'border-border bg-paper'
                    : isComplete
                    ? 'border-forest-700 bg-forest-700'
                    : 'border-border bg-paper'
                } ${isCurrent ? 'ring-4 ring-forest-500/20' : ''}`}
              />
              <span
                className={`text-[10px] font-medium text-center leading-tight max-w-[70px] ${
                  isRejected ? 'text-slate-400' : isComplete ? 'text-forest-700' : 'text-slate-400'
                }`}
              >
                {STATUS_LABELS[stage]}
              </span>
            </div>
            {!isLast && (
              <span
                className={`h-0.5 flex-1 -mt-4 ${
                  !isRejected && index < currentIndex ? 'bg-forest-700' : 'bg-border'
                }`}
              />
            )}
          </div>
        );
      })}
      {isRejected && (
        <span className="ml-3 -mt-4 text-[11px] font-medium text-danger whitespace-nowrap">
          ✕ Rejected
        </span>
      )}
    </div>
  );
};

export default StatusPipeline;

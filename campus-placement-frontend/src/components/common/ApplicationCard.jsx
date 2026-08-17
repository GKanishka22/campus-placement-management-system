import { useState } from 'react';
import StatusPipeline from '../common/StatusPipeline';
import Badge from '../common/Badge';
import { APPLICATION_STATUSES, STATUS_LABELS } from '../../utils/constants';

const ApplicationCard = ({ application, onEdit, onDelete, onStatusChange }) => {
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const handleStatusChange = async (event) => {
    const newStatus = event.target.value;
    setIsUpdatingStatus(true);
    try {
      await onStatusChange(application.id, newStatus);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-paper p-5">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <p className="font-display text-lg text-ink">{application.companyName}</p>
          <p className="text-sm text-slate-600">{application.companyRole}</p>
          <p className="text-xs text-slate-400 mt-1">
            Applied {new Date(application.appliedDate).toLocaleDateString()}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {application.currentStatus === 'OFFER_RECEIVED' && <Badge variant="gold">Offer</Badge>}
          {application.currentStatus === 'REJECTED' && (
            <span className="text-xs font-medium text-danger">Rejected</span>
          )}
          <button
            onClick={() => onEdit(application)}
            className="text-sm font-medium text-forest-700 hover:text-forest-900"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(application)}
            className="text-sm font-medium text-danger hover:opacity-80"
          >
            Delete
          </button>
        </div>
      </div>

      <StatusPipeline currentStatus={application.currentStatus} />

      <div className="mt-5 flex items-center justify-between gap-4">
        {application.notes && (
          <p className="text-sm text-slate-600 line-clamp-2 flex-1">{application.notes}</p>
        )}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          <label htmlFor={`status-${application.id}`} className="text-xs text-slate-400">
            Update status
          </label>
          <select
            id={`status-${application.id}`}
            value={application.currentStatus}
            onChange={handleStatusChange}
            disabled={isUpdatingStatus}
            className="rounded-lg border border-border bg-paper px-2.5 py-1.5 text-xs text-ink
              focus:outline-none focus:ring-2 focus:ring-forest-500/40 disabled:opacity-50"
          >
            {APPLICATION_STATUSES.map((status) => (
              <option key={status} value={status}>
                {STATUS_LABELS[status]}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default ApplicationCard;

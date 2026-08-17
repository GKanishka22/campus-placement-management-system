import { useEffect, useState } from 'react';
import Loader from '../../components/common/Loader';
import AlertBanner from '../../components/common/AlertBanner';
import PrimaryButton from '../../components/common/PrimaryButton';
import StatCard from '../../components/common/StatCard';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ApplicationCard from '../../components/common/ApplicationCard';
import ApplicationForm from '../../components/forms/ApplicationForm';
import { applicationService } from '../../services/applicationService';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadAll = async () => {
    setIsLoading(true);
    setLoadError('');
    try {
      const [apps, summaryData] = await Promise.all([
        applicationService.getMyApplications(),
        applicationService.getSummary(),
      ]);
      setApplications(apps);
      setSummary(summaryData);
    } catch (err) {
      setLoadError(err.response?.data?.message || 'Could not load your applications.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const refreshSummary = async () => {
    try {
      setSummary(await applicationService.getSummary());
    } catch {
      // Summary refresh failing silently is acceptable — the list itself still updates.
    }
  };

  const handleCreate = async (payload) => {
    const created = await applicationService.createApplication(payload);
    setApplications((prev) => [created, ...prev]);
    setIsFormOpen(false);
    refreshSummary();
  };

  const handleUpdate = async (payload) => {
    const updated = await applicationService.updateApplication(editingApplication.id, payload);
    setApplications((prev) => prev.map((app) => (app.id === updated.id ? updated : app)));
    setEditingApplication(null);
    refreshSummary();
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    const updated = await applicationService.updateStatus(applicationId, newStatus);
    setApplications((prev) => prev.map((app) => (app.id === updated.id ? updated : app)));
    refreshSummary();
  };

  const handleDeleteConfirmed = async () => {
    setIsDeleting(true);
    try {
      await applicationService.deleteApplication(pendingDelete.id);
      setApplications((prev) => prev.filter((app) => app.id !== pendingDelete.id));
      setPendingDelete(null);
      refreshSummary();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div>
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl text-ink mb-1">Application Tracker</h1>
          <p className="text-slate-600 text-sm">
            Every application, every stage, in one place.
          </p>
        </div>
        <PrimaryButton onClick={() => setIsFormOpen(true)} className="w-auto px-5 shrink-0">
          + Add application
        </PrimaryButton>
      </div>

      {summary && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Applications" value={summary.totalApplications} />
          <StatCard label="Active" value={summary.activeApplications} />
          <StatCard label="Offers" value={summary.offers} accent />
          <StatCard label="Success Rate" value={`${summary.successRate}%`} />
        </div>
      )}

      <AlertBanner message={loadError} />

      {isLoading ? (
        <Loader label="Loading your applications…" />
      ) : applications.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-paper px-6 py-16 text-center">
          <p className="font-display text-lg text-ink mb-1">No applications yet</p>
          <p className="text-slate-600 text-sm mb-5">
            Add your first application to start tracking your placement season.
          </p>
          <PrimaryButton onClick={() => setIsFormOpen(true)} className="w-auto px-5 mx-auto">
            + Add application
          </PrimaryButton>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
              onEdit={setEditingApplication}
              onDelete={setPendingDelete}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      {isFormOpen && (
        <Modal title="Add application" onClose={() => setIsFormOpen(false)}>
          <ApplicationForm onSubmit={handleCreate} submitLabel="Add application" />
        </Modal>
      )}

      {editingApplication && (
        <Modal title="Edit application" onClose={() => setEditingApplication(null)}>
          <ApplicationForm
            initialValues={editingApplication}
            onSubmit={handleUpdate}
            submitLabel="Save changes"
          />
        </Modal>
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Delete application?"
          message={`This will permanently remove your application to ${pendingDelete.companyName}. This can't be undone.`}
          confirmLabel="Delete"
          isLoading={isDeleting}
          onConfirm={handleDeleteConfirmed}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </div>
  );
};

export default Applications;

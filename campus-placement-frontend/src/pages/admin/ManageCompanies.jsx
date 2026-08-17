import { useEffect, useState } from 'react';
import Table from '../../components/common/Table';
import Loader from '../../components/common/Loader';
import AlertBanner from '../../components/common/AlertBanner';
import PrimaryButton from '../../components/common/PrimaryButton';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import CompanyForm from '../../components/forms/CompanyForm';
import { adminService } from '../../services/adminService';
import { companyService } from '../../services/companyService';

const ManageCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const load = async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await adminService.getCompanies({ size: 100 });
      setCompanies(data.content);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load companies.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (payload) => {
    await companyService.createCompany(payload);
    setIsFormOpen(false);
    load();
  };

  const handleUpdate = async (payload) => {
    await companyService.updateCompany(editingCompany.id, payload);
    setEditingCompany(null);
    load();
  };

  const handleDeleteConfirmed = async () => {
    setIsDeleting(true);
    setError('');
    try {
      await companyService.deleteCompany(pendingDelete.id);
      setPendingDelete(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete this company.');
      setPendingDelete(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const columns = [
    { key: 'name', header: 'Company' },
    { key: 'role', header: 'Role' },
    { key: 'packageLpa', header: 'Package (LPA)' },
    { key: 'minCgpa', header: 'Min CGPA' },
    {
      key: 'actions',
      header: '',
      render: (row) => (
        <div className="flex items-center gap-3">
          <button
            onClick={() => setEditingCompany(row)}
            className="text-sm font-medium text-forest-700 hover:text-forest-900"
          >
            Edit
          </button>
          <button
            onClick={() => setPendingDelete(row)}
            className="text-sm font-medium text-danger hover:opacity-80"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl text-ink mb-1">Manage Companies</h1>
          <p className="text-slate-600 text-sm">{companies.length} companies listed.</p>
        </div>
        <PrimaryButton onClick={() => setIsFormOpen(true)} className="w-auto px-5 shrink-0">
          + Add company
        </PrimaryButton>
      </div>

      <AlertBanner message={error} />

      {isLoading ? (
        <Loader label="Loading companies…" />
      ) : (
        <Table columns={columns} data={companies} emptyMessage="No companies added yet." />
      )}

      {isFormOpen && (
        <Modal title="Add company" onClose={() => setIsFormOpen(false)}>
          <CompanyForm onSubmit={handleCreate} submitLabel="Add company" />
        </Modal>
      )}

      {editingCompany && (
        <Modal title="Edit company" onClose={() => setEditingCompany(null)}>
          <CompanyForm initialValues={editingCompany} onSubmit={handleUpdate} submitLabel="Save changes" />
        </Modal>
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Delete company?"
          message={`This will permanently remove ${pendingDelete.name}. Companies with existing student applications can't be deleted until those applications are removed first.`}
          confirmLabel="Delete"
          isLoading={isDeleting}
          onConfirm={handleDeleteConfirmed}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </div>
  );
};

export default ManageCompanies;

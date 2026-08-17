import { useEffect, useState } from 'react';
import Table from '../../components/common/Table';
import SearchBar from '../../components/common/SearchBar';
import Pagination from '../../components/common/Pagination';
import Loader from '../../components/common/Loader';
import AlertBanner from '../../components/common/AlertBanner';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { adminService } from '../../services/adminService';
import { useDebounce } from '../../hooks/useDebounce';
import { usePagination } from '../../hooks/usePagination';

const ManageStudents = () => {
  const [search, setSearch] = useState('');
  const [result, setResult] = useState({ content: [], totalPages: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const debouncedSearch = useDebounce(search);
  const { page, size, nextPage, prevPage, goToPage, resetPage } = usePagination(0, 10);

  useEffect(() => {
    resetPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const load = async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await adminService.getStudents({ search: debouncedSearch || undefined, page, size });
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load students.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, page]);

  const handleDeleteConfirmed = async () => {
    setIsDeleting(true);
    try {
      await adminService.deleteStudent(pendingDelete.id);
      setPendingDelete(null);
      load();
    } finally {
      setIsDeleting(false);
    }
  };

  const columns = [
    { key: 'fullName', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'college', header: 'College' },
    { key: 'branch', header: 'Branch' },
    { key: 'graduationYear', header: 'Grad. year' },
    { key: 'cgpa', header: 'CGPA' },
    {
      key: 'actions',
      header: '',
      render: (row) => (
        <button
          onClick={() => setPendingDelete(row)}
          className="text-sm font-medium text-danger hover:opacity-80"
        >
          Delete
        </button>
      ),
    },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl text-ink mb-1">Manage Students</h1>
      <p className="text-slate-600 text-sm mb-6">
        {result.totalElements ?? 0} student{result.totalElements === 1 ? '' : 's'} registered.
      </p>

      <div className="max-w-sm mb-6">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or email…" />
      </div>

      <AlertBanner message={error} />

      {isLoading ? (
        <Loader label="Loading students…" />
      ) : (
        <>
          <Table columns={columns} data={result.content} emptyMessage="No students found." />
          <Pagination
            page={page}
            totalPages={result.totalPages}
            onPrev={prevPage}
            onNext={() => nextPage(result.totalPages)}
            onGoTo={goToPage}
          />
        </>
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Remove student?"
          message={`This will permanently delete ${pendingDelete.fullName}'s account, applications, and resumes. This can't be undone.`}
          confirmLabel="Delete"
          isLoading={isDeleting}
          onConfirm={handleDeleteConfirmed}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </div>
  );
};

export default ManageStudents;

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../../components/common/Loader';
import AlertBanner from '../../components/common/AlertBanner';
import Badge from '../../components/common/Badge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ResumeUpload from '../../components/resume/ResumeUpload';
import { resumeService } from '../../services/resumeService';

const Resume = () => {
  const [resumes, setResumes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const load = async () => {
    setIsLoading(true);
    setLoadError('');
    try {
      setResumes(await resumeService.getMyResumes());
    } catch (err) {
      setLoadError(err.response?.data?.message || 'Could not load your resumes.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleUpload = async (file) => {
    const uploaded = await resumeService.uploadResume(file);
    setResumes((prev) => [uploaded, ...prev]);
  };

  const handleDeleteConfirmed = async () => {
    setIsDeleting(true);
    try {
      await resumeService.deleteResume(pendingDelete.id);
      setResumes((prev) => prev.filter((r) => r.id !== pendingDelete.id));
      setPendingDelete(null);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl text-ink mb-1">Resume</h1>
      <p className="text-slate-600 text-sm mb-6">
        Upload each version of your resume — every upload is kept so you can track improvements over time.
      </p>

      <div className="mb-8">
        <ResumeUpload onUpload={handleUpload} />
      </div>

      <AlertBanner message={loadError} />

      {isLoading ? (
        <Loader label="Loading your resumes…" />
      ) : resumes.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-paper px-6 py-12 text-center">
          <p className="font-display text-lg text-ink mb-1">No resumes yet</p>
          <p className="text-slate-600 text-sm">Upload your first resume to get started.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {resumes.map((resume) => (
            <div
              key={resume.id}
              className="rounded-xl border border-border bg-paper p-4 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-ink truncate">{resume.fileName}</p>
                  <Badge variant="neutral">v{resume.version}</Badge>
                  {resume.analyzed && <Badge variant="forest">Analyzed</Badge>}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Uploaded {new Date(resume.uploadedAt).toLocaleDateString()}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Link
                  to={`/ats-analyzer?resumeId=${resume.id}`}
                  className="text-sm font-medium text-forest-700 hover:text-forest-900"
                >
                  {resume.analyzed ? 'View analysis' : 'Analyze'}
                </Link>
                <button
                  onClick={() => resumeService.downloadResume(resume.id, resume.fileName)}
                  className="text-sm font-medium text-ink hover:text-forest-700"
                >
                  Download
                </button>
                <button
                  onClick={() => setPendingDelete(resume)}
                  className="text-sm font-medium text-danger hover:opacity-80"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Delete resume?"
          message={`This will permanently remove "${pendingDelete.fileName}" (v${pendingDelete.version}) and its analysis. This can't be undone.`}
          confirmLabel="Delete"
          isLoading={isDeleting}
          onConfirm={handleDeleteConfirmed}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </div>
  );
};

export default Resume;

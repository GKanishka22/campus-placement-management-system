import { useRef, useState } from 'react';
import PrimaryButton from '../common/PrimaryButton';

const ResumeUpload = ({ onUpload }) => {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (file) => {
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setError('Only PDF files are accepted.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('File must be smaller than 5MB.');
      return;
    }

    setError('');
    setIsUploading(true);
    try {
      await onUpload(file);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not upload resume.');
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className={`rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
          isDragging ? 'border-forest-500 bg-forest-500/5' : 'border-border bg-paper'
        }`}
      >
        <p className="font-display text-lg text-ink mb-1">Upload your resume</p>
        <p className="text-sm text-slate-600 mb-5">Drag and drop a PDF here, or browse from your device.</p>

        <PrimaryButton
          type="button"
          isLoading={isUploading}
          onClick={() => inputRef.current?.click()}
          className="w-auto px-5 mx-auto"
        >
          {isUploading ? 'Uploading…' : 'Choose PDF'}
        </PrimaryButton>

        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        <p className="mt-3 text-xs text-slate-400">PDF only, up to 5MB. Each upload creates a new version.</p>
        {error && <p className="mt-2 text-xs text-danger">{error}</p>}
      </div>
    </div>
  );
};

export default ResumeUpload;

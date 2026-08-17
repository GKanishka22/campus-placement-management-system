import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Loader from '../../components/common/Loader';
import AlertBanner from '../../components/common/AlertBanner';
import PrimaryButton from '../../components/common/PrimaryButton';
import AtsScoreCard from '../../components/resume/AtsScoreCard';
import AtsSuggestionsList from '../../components/resume/AtsSuggestionsList';
import { resumeService } from '../../services/resumeService';

const AtsAnalyzer = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [resumes, setResumes] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState(searchParams.get('resumeId') || '');
  const [analysis, setAnalysis] = useState(null);

  const [isLoadingResumes, setIsLoadingResumes] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let isCurrent = true;
    resumeService
      .getMyResumes()
      .then((data) => {
        if (!isCurrent) return;
        setResumes(data);
        if (!selectedResumeId && data.length > 0) {
          setSelectedResumeId(String(data[0].id));
        }
      })
      .finally(() => {
        if (isCurrent) setIsLoadingResumes(false);
      });
    return () => {
      isCurrent = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!selectedResumeId) return;
    setSearchParams({ resumeId: selectedResumeId });

    let isCurrent = true;
    setError('');
    resumeService
      .getAnalysis(selectedResumeId)
      .then((data) => {
        if (isCurrent) setAnalysis(data);
      })
      .catch(() => {
        if (isCurrent) setAnalysis(null);
      });
    return () => {
      isCurrent = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedResumeId]);

  const handleAnalyze = async () => {
    if (!selectedResumeId) return;
    setIsAnalyzing(true);
    setError('');
    try {
      const result = await resumeService.analyzeResume(selectedResumeId);
      setAnalysis(result);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not analyze this resume.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (isLoadingResumes) return <Loader label="Loading your resumes…" />;

  if (resumes.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-paper px-6 py-16 text-center max-w-2xl">
        <p className="font-display text-lg text-ink mb-1">No resumes to analyze yet</p>
        <p className="text-slate-600 text-sm">Upload a resume on the Resume page first.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl text-ink mb-1">ATS Analyzer</h1>
      <p className="text-slate-600 text-sm mb-6">
        A rule-based check against the sections recruiters and ATS software expect to find.
      </p>

      <div className="flex items-center gap-3 mb-6">
        <select
          value={selectedResumeId}
          onChange={(e) => setSelectedResumeId(e.target.value)}
          className="rounded-lg border border-border bg-paper px-3.5 py-2.5 text-sm text-ink
            focus:outline-none focus:ring-2 focus:ring-forest-500/40 focus:border-forest-500"
        >
          {resumes.map((r) => (
            <option key={r.id} value={r.id}>
              {r.fileName} (v{r.version})
            </option>
          ))}
        </select>
        <PrimaryButton onClick={handleAnalyze} isLoading={isAnalyzing} className="w-auto px-5">
          {analysis ? 'Re-analyze' : 'Run analysis'}
        </PrimaryButton>
      </div>

      <AlertBanner message={error} />

      {analysis ? (
        <div className="space-y-6">
          <AtsScoreCard analysis={analysis} />
          <AtsSuggestionsList
            missingSections={analysis.missingSections}
            suggestions={analysis.suggestions}
          />
        </div>
      ) : (
        !isAnalyzing && (
          <div className="rounded-xl border border-dashed border-border bg-paper px-6 py-12 text-center">
            <p className="text-slate-600 text-sm">
              This resume hasn't been analyzed yet. Click "Run analysis" to get your ATS score.
            </p>
          </div>
        )
      )}
    </div>
  );
};

export default AtsAnalyzer;

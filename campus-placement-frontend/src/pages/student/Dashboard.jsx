import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { dashboardService } from '../../services/dashboardService';
import StatCard from '../../components/common/StatCard';
import Loader from '../../components/common/Loader';
import AlertBanner from '../../components/common/AlertBanner';

const Dashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isCurrent = true;
    dashboardService
      .getStudentDashboard()
      .then((result) => {
        if (isCurrent) setData(result);
      })
      .catch((err) => {
        if (isCurrent) setError(err.response?.data?.message || 'Could not load your dashboard.');
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  return (
    <div>
      <h1 className="font-display text-2xl text-ink mb-1">
        Hello, {user?.fullName?.split(' ')[0] || 'there'}
      </h1>
      <p className="text-slate-600 text-sm mb-8">
        You're signed in as <span className="font-medium">{user?.email}</span>. Here's where your
        placement season stands.
      </p>

      {isLoading ? (
        <Loader label="Loading your stats…" />
      ) : error ? (
        <AlertBanner message={error} />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8">
            <StatCard label="Total Applications" value={data.totalApplications} />
            <StatCard label="Active Applications" value={data.activeApplications} />
            <StatCard label="Offers" value={data.offers} accent />
            <StatCard label="Success Rate" value={`${data.successRate}%`} />
            <StatCard
              label="Resume ATS Score"
              value={data.latestAtsScore != null ? `${data.latestAtsScore}` : '—'}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="rounded-xl border border-border bg-paper px-6 py-8 flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-lg text-ink mb-1">Track your applications</p>
                <p className="text-slate-600 text-sm">
                  Add companies you've applied to and move them through each stage.
                </p>
              </div>
              <Link
                to="/applications"
                className="shrink-0 rounded-lg bg-forest-700 px-4 py-2.5 text-sm font-medium text-paper hover:bg-forest-900 transition-colors"
              >
                Open tracker
              </Link>
            </div>

            <div className="rounded-xl border border-border bg-paper px-6 py-8 flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-lg text-ink mb-1">
                  {data.latestAtsScore != null ? 'Check your ATS score' : 'Upload your resume'}
                </p>
                <p className="text-slate-600 text-sm">
                  {data.latestAtsScore != null
                    ? 'See section-by-section feedback and suggestions.'
                    : 'Run it through the ATS analyzer to get a score and suggestions.'}
                </p>
              </div>
              <Link
                to={data.latestAtsScore != null ? '/ats-analyzer' : '/resume'}
                className="shrink-0 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-ink hover:bg-paper-dim transition-colors"
              >
                {data.latestAtsScore != null ? 'View analysis' : 'Upload resume'}
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;

import { useEffect, useState } from 'react';
import StatCard from '../../components/common/StatCard';
import Loader from '../../components/common/Loader';
import AlertBanner from '../../components/common/AlertBanner';
import StatusPieChart from '../../components/charts/StatusPieChart';
import CompanyBarChart from '../../components/charts/CompanyBarChart';
import MonthlyLineChart from '../../components/charts/MonthlyLineChart';
import { dashboardService } from '../../services/dashboardService';

const Analytics = () => {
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
        if (isCurrent) setError(err.response?.data?.message || 'Could not load analytics.');
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  if (isLoading) return <Loader label="Loading your analytics…" />;
  if (error) return <AlertBanner message={error} />;
  if (!data) return null;

  const hasApplications = data.totalApplications > 0;

  return (
    <div>
      <h1 className="font-display text-2xl text-ink mb-1">Analytics</h1>
      <p className="text-slate-600 text-sm mb-6">A closer look at your placement season so far.</p>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8">
        <StatCard label="Total Applications" value={data.totalApplications} />
        <StatCard label="Active" value={data.activeApplications} />
        <StatCard label="Offers" value={data.offers} accent />
        <StatCard label="Rejected" value={data.rejected} />
        <StatCard label="Success Rate" value={`${data.successRate}%`} />
      </div>

      {!hasApplications ? (
        <div className="rounded-xl border border-dashed border-border bg-paper px-6 py-16 text-center">
          <p className="font-display text-lg text-ink mb-1">Nothing to chart yet</p>
          <p className="text-slate-600 text-sm">Add applications on the tracker to see your analytics here.</p>
        </div>
      ) : (
        <>
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div className="rounded-xl border border-border bg-paper p-6">
              <p className="font-display text-lg text-ink mb-4">Applications by status</p>
              <div className="h-64">
                <StatusPieChart data={data.applicationsByStatus} />
              </div>
            </div>
            <div className="rounded-xl border border-border bg-paper p-6">
              <p className="font-display text-lg text-ink mb-4">Applications by company</p>
              <div className="h-64">
                <CompanyBarChart data={data.applicationsByCompany} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-paper p-6">
            <p className="font-display text-lg text-ink mb-4">Monthly application trend</p>
            <div className="h-64">
              <MonthlyLineChart data={data.monthlyApplications} />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Analytics;

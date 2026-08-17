import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../../components/common/StatCard';
import Loader from '../../components/common/Loader';
import AlertBanner from '../../components/common/AlertBanner';
import StatusPieChart from '../../components/charts/StatusPieChart';
import CompanyBarChart from '../../components/charts/CompanyBarChart';
import MonthlyLineChart from '../../components/charts/MonthlyLineChart';
import { dashboardService } from '../../services/dashboardService';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isCurrent = true;
    dashboardService
      .getAdminDashboard()
      .then((result) => {
        if (isCurrent) setData(result);
      })
      .catch((err) => {
        if (isCurrent) setError(err.response?.data?.message || 'Could not load admin dashboard.');
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  if (isLoading) return <Loader label="Loading admin dashboard…" />;
  if (error) return <AlertBanner message={error} />;
  if (!data) return null;

  return (
    <div>
      <h1 className="font-display text-2xl text-ink mb-1">Admin console</h1>
      <p className="text-slate-600 text-sm mb-6">
        A season-wide view of students, companies, and placement activity.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <StatCard label="Students" value={data.totalStudents ?? 0} />
        <StatCard label="Companies" value={data.totalCompanies ?? 0} />
        <StatCard label="Applications" value={data.totalApplications} />
        <StatCard label="Active" value={data.activeApplications} />
        <StatCard label="Offers" value={data.offers} accent />
        <StatCard label="Success Rate" value={`${data.successRate}%`} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="rounded-xl border border-border bg-paper p-6">
          <p className="font-display text-lg text-ink mb-4">Applications by status</p>
          <div className="h-64">
            <StatusPieChart data={data.applicationsByStatus} />
          </div>
        </div>
        <div className="rounded-xl border border-border bg-paper p-6">
          <p className="font-display text-lg text-ink mb-4">Top companies by applications</p>
          <div className="h-64">
            <CompanyBarChart data={data.applicationsByCompany} />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-paper p-6 mb-8">
        <p className="font-display text-lg text-ink mb-4">Monthly application trend</p>
        <div className="h-64">
          <MonthlyLineChart data={data.monthlyApplications} />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-paper p-6">
        <div className="flex items-center justify-between mb-4">
          <p className="font-display text-lg text-ink">Recently registered students</p>
          <Link to="/admin/students" className="text-sm font-medium text-forest-700 hover:text-forest-900">
            View all →
          </Link>
        </div>
        {data.recentStudents?.length > 0 ? (
          <ul className="divide-y divide-border">
            {data.recentStudents.map((student) => (
              <li key={student.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-ink">{student.fullName}</p>
                  <p className="text-xs text-slate-400">{student.email}</p>
                </div>
                <p className="text-xs text-slate-400">{student.college}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-400">No students registered yet.</p>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

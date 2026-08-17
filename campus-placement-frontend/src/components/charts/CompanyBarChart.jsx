import { Bar } from 'react-chartjs-2';
import { CHART_COLORS } from './chartSetup';

const CompanyBarChart = ({ data }) => {
  const entries = Object.entries(data || {});

  if (entries.length === 0) {
    return <p className="text-sm text-slate-400 text-center py-12">No application data yet.</p>;
  }

  const chartData = {
    labels: entries.map(([company]) => company),
    datasets: [
      {
        label: 'Applications',
        data: entries.map(([, count]) => count),
        backgroundColor: CHART_COLORS.forest500,
        borderRadius: 6,
        maxBarThickness: 36,
      },
    ],
  };

  return (
    <Bar
      data={chartData}
      options={{
        indexAxis: 'y',
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { precision: 0, color: '#8a978f' }, grid: { color: '#e3e0d6' } },
          y: { ticks: { color: '#4b5a54' }, grid: { display: false } },
        },
      }}
    />
  );
};

export default CompanyBarChart;

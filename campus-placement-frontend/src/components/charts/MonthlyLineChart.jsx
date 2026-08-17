import { Line } from 'react-chartjs-2';
import { CHART_COLORS } from './chartSetup';

const MonthlyLineChart = ({ data }) => {
  const entries = Object.entries(data || {});

  if (entries.length === 0) {
    return <p className="text-sm text-slate-400 text-center py-12">No application data yet.</p>;
  }

  const chartData = {
    labels: entries.map(([month]) => month),
    datasets: [
      {
        label: 'Applications',
        data: entries.map(([, count]) => count),
        borderColor: CHART_COLORS.forest700,
        backgroundColor: 'rgba(27, 67, 50, 0.1)',
        pointBackgroundColor: CHART_COLORS.gold500,
        pointRadius: 4,
        tension: 0.3,
        fill: true,
      },
    ],
  };

  return (
    <Line
      data={chartData}
      options={{
        plugins: { legend: { display: false } },
        scales: {
          y: { ticks: { precision: 0, color: '#8a978f' }, grid: { color: '#e3e0d6' }, beginAtZero: true },
          x: { ticks: { color: '#4b5a54' }, grid: { display: false } },
        },
      }}
    />
  );
};

export default MonthlyLineChart;

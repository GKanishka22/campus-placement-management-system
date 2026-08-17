import { Pie } from 'react-chartjs-2';
import { STATUS_COLORS } from './chartSetup';
import { STATUS_LABELS } from '../../utils/constants';

const StatusPieChart = ({ data }) => {
  const entries = Object.entries(data || {});

  if (entries.length === 0) {
    return <p className="text-sm text-slate-400 text-center py-12">No application data yet.</p>;
  }

  const chartData = {
    labels: entries.map(([status]) => STATUS_LABELS[status] || status),
    datasets: [
      {
        data: entries.map(([, count]) => count),
        backgroundColor: entries.map(([status]) => STATUS_COLORS[status] || '#8a978f'),
        borderColor: '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  return (
    <Pie
      data={chartData}
      options={{
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 10, font: { size: 11 }, color: '#4b5a54' },
          },
        },
      }}
    />
  );
};

export default StatusPieChart;

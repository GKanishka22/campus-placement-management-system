import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);

// Palette pulled from our design tokens (index.css) so charts match the rest of the UI.
export const CHART_COLORS = {
  forest900: '#0e2a20',
  forest700: '#1b4332',
  forest500: '#2d6a4f',
  gold500: '#c9a227',
  gold400: '#dab94a',
  slate400: '#8a978f',
  danger: '#b3261e',
  border: '#e3e0d6',
};

export const STATUS_COLORS = {
  APPLIED: '#8a978f',
  ONLINE_ASSESSMENT: '#2d6a4f',
  TECHNICAL_INTERVIEW: '#1b4332',
  HR_INTERVIEW: '#c9a227',
  OFFER_RECEIVED: '#0e2a20',
  REJECTED: '#b3261e',
};

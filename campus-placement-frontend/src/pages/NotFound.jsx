import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-paper px-6 text-center">
      <p className="font-display text-5xl text-forest-700 mb-3">404</p>
      <p className="text-slate-600 text-sm mb-6">This page doesn't exist.</p>
      <Link
        to="/"
        className="rounded-lg bg-forest-700 px-4 py-2.5 text-sm font-medium text-paper hover:bg-forest-900"
      >
        Back home
      </Link>
    </div>
  );
};

export default NotFound;

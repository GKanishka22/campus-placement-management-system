import { useAuth } from '../../hooks/useAuth';
import DarkModeToggle from './DarkModeToggle';

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between border-b border-border bg-paper px-4 sm:px-6 py-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          aria-label="Open menu"
          className="md:hidden h-9 w-9 shrink-0 rounded-lg flex items-center justify-center text-ink hover:bg-paper-dim transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div className="min-w-0">
          <p className="text-sm text-slate-400">Welcome back</p>
          <p className="font-display text-lg text-ink truncate">{user?.fullName || user?.email}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <span className="hidden sm:inline text-xs font-medium uppercase tracking-wide text-slate-400">
          {user?.role === 'ROLE_ADMIN' ? 'Administrator' : 'Student'}
        </span>
        <DarkModeToggle />
        <button
          onClick={logout}
          className="rounded-lg border border-border px-3.5 py-1.5 text-sm font-medium text-ink
            hover:bg-paper-dim transition-colors"
        >
          Log out
        </button>
      </div>
    </header>
  );
};

export default Navbar;

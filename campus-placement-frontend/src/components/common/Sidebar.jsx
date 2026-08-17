import { NavLink } from 'react-router-dom';

const studentLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/applications', label: 'Applications' },
  { to: '/companies', label: 'Companies' },
  { to: '/resume', label: 'Resume' },
  { to: '/ats-analyzer', label: 'ATS Analyzer' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/profile', label: 'My Profile' },
];
const adminLinks = [
  { to: '/admin', label: 'Admin Dashboard', end: true },
  { to: '/admin/students', label: 'Manage Students' },
  { to: '/admin/companies', label: 'Manage Companies' },
];

const SidebarContent = ({ links, onNavigate }) => (
  <>
    <div className="flex items-center gap-2.5 px-2 mb-8">
      <div className="h-8 w-8 rounded-full border-2 border-gold-500 flex items-center justify-center">
        <span className="font-display text-forest-700 text-base">C</span>
      </div>
      <span className="font-display text-lg text-forest-900 dark:text-paper">Campus Placement</span>
    </div>

    <nav className="flex flex-col gap-1">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.end}
          onClick={onNavigate}
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-forest-700 text-paper'
                : 'text-slate-600 hover:bg-paper-dim hover:text-ink'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  </>
);

const Sidebar = ({ isAdmin, isMobileOpen = false, onCloseMobile }) => {
  const links = isAdmin ? adminLinks : studentLinks;

  return (
    <>
      {/* Desktop: static sidebar */}
      <aside className="hidden md:flex md:w-60 md:flex-col border-r border-border bg-paper px-4 py-6 shrink-0">
        <SidebarContent links={links} />
      </aside>

      {/* Mobile: slide-over drawer */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-64 max-w-[80vw] h-full bg-paper px-4 py-6 shadow-xl flex flex-col">
            <button
              onClick={onCloseMobile}
              aria-label="Close menu"
              className="absolute top-4 right-4 h-8 w-8 rounded-full flex items-center justify-center text-slate-400 hover:bg-paper-dim hover:text-ink"
            >
              ✕
            </button>
            <SidebarContent links={links} onNavigate={onCloseMobile} />
          </aside>
        </div>
      )}
    </>
  );
};

export default Sidebar;

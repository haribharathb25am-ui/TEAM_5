import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  AlertTriangle,
  GraduationCap,
  HeartHandshake,
  LayoutDashboard,
  Menu,
  RotateCcw,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import StudentProfileModal from './StudentProfileModal';
import './Layout.css';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/students', label: 'Students', icon: Users },
  { to: '/teachers', label: 'Teachers', icon: GraduationCap },
  { to: '/high-risk', label: 'High Risk', icon: AlertTriangle },
  { to: '/mentor-allocation', label: 'Mentor Allocation', icon: UserCheck },
  { to: '/academic-support', label: 'Academic Support', icon: HeartHandshake },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { students, resetDemoData, toast } = useDashboard();
  const highRiskCount = students.filter((s) => s.riskLevel === 'High').length;

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h2>EduTrack AI</h2>
            <span>Admin Portal</span>
          </div>
          <button
            className="sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <Icon size={19} />
              <span>{label}</span>
              {to === '/high-risk' && highRiskCount > 0 && (
                <span className="nav-count-pill">{highRiskCount}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="reset-demo-btn" onClick={resetDemoData}>
            <RotateCcw size={15} />
            Reset Demo Data
          </button>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-toggle-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>
            <div>
              <h1 className="topbar-title">
                Student Dropout Risk &amp; Academic Support
              </h1>
              <p className="topbar-subtitle">
                Institution-wide monitoring &amp; intervention control center
              </p>
            </div>
          </div>

          <div className="topbar-right">
            <div className="admin-pill">
              <ShieldCheck size={16} />
              <span>System Admin</span>
            </div>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>

      <StudentProfileModal />

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}


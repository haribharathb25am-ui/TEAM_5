import {
  AlertTriangle,
  Bell,
  GraduationCap,
  HeartHandshake,
  ShieldAlert,
  UserCheck,
  UserX,
  Users,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../context/DashboardContext';
import { DEPARTMENTS, MONTHLY_TREND_DATA } from '../data/mockData';
import './OverviewPage.css';

const RISK_COLORS = {
  High: '#ef4444',
  Medium: '#f59e0b',
  Low: '#10b981',
};

export default function OverviewPage() {
  const { students, teachers, supportCases, alerts } = useDashboard();
  const navigate = useNavigate();

  const totalDepartments = 10;
  const totalStudents = 5000;
  const totalTeachers = 60;
  const totalMentors = teachers.filter((t) => t.mentorEligible).length;
  const highRiskCount = students.filter((s) => s.riskLevel === 'High').length;
  const mediumRiskCount = students.filter((s) => s.riskLevel === 'Medium').length;
  const lowRiskCount = students.filter((s) => s.riskLevel === 'Low').length;
  const withoutMentorCount = students.filter((s) => !s.mentorId).length;
  const activeSupportCount = supportCases.filter(
    (c) => c.status !== 'Completed'
  ).length;
  const completedSupportCount = supportCases.filter(
    (c) => c.status === 'Completed'
  ).length;

  const riskPieData = [
    { name: 'High Risk', value: highRiskCount, color: RISK_COLORS.High },
    { name: 'Medium Risk', value: mediumRiskCount, color: RISK_COLORS.Medium },
    { name: 'Low Risk', value: lowRiskCount, color: RISK_COLORS.Low },
  ];

  const deptChartData = DEPARTMENTS.map((dept) => {
    const deptStudents = students.filter((s) => s.department === dept);
    return {
      department: dept,
      High: deptStudents.filter((s) => s.riskLevel === 'High').length,
      Medium: deptStudents.filter((s) => s.riskLevel === 'Medium').length,
      Low: deptStudents.filter((s) => s.riskLevel === 'Low').length,
    };
  });

  return (
    <div className="overview-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Admin Overview Dashboard</h2>
          <p className="page-subtitle">
            Real-time snapshot of student risk levels, mentor coverage, and academic support.
          </p>
        </div>
        <div className="overview-quick-actions">
          <button
            className="btn btn-outline"
            onClick={() => navigate('/high-risk')}
          >
            <AlertTriangle size={16} />
            View High Risk ({highRiskCount})
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/mentor-allocation')}
          >
            <UserCheck size={16} />
            Allocate Mentors
          </button>
        </div>
      </div>

      <section className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon indigo">
            <Users size={21} />
          </div>
          <div>
            <span className="kpi-label">Total Students</span>
            <h3 className="kpi-value">{totalStudents.toLocaleString()}</h3>
            <p className="kpi-meta">Across {totalDepartments} departments</p>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon navy">
            <GraduationCap size={21} />
          </div>
          <div>
            <span className="kpi-label">Teachers / Mentors</span>
            <h3 className="kpi-value">
              {totalTeachers} <span className="kpi-slash">/ {totalMentors}</span>
            </h3>
            <p className="kpi-meta">{totalMentors} eligible faculty mentors</p>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon danger">
            <ShieldAlert size={21} />
          </div>
          <div>
            <span className="kpi-label">Risk Breakdown</span>
            <h3 className="kpi-value">{highRiskCount} High</h3>
            <p className="kpi-meta">
              {mediumRiskCount} Medium &bull; {lowRiskCount} Low
            </p>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon warning">
            <UserX size={21} />
          </div>
          <div>
            <span className="kpi-label">Without Mentors</span>
            <h3 className="kpi-value">{withoutMentorCount}</h3>
            <p className="kpi-meta">Students awaiting mentor pairing</p>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon success">
            <HeartHandshake size={21} />
          </div>
          <div>
            <span className="kpi-label">Academic Support</span>
            <h3 className="kpi-value">{activeSupportCount} Active</h3>
            <p className="kpi-meta">{completedSupportCount} cases completed</p>
          </div>
        </div>
      </section>

      <section className="charts-grid">
        <div className="panel-card">
          <div className="panel-card-header">
            <h3 className="panel-card-title">Dropout Risk Distribution</h3>
          </div>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={270}>
              <PieChart>
                <Pie
                  data={riskPieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={62}
                  outerRadius={95}
                  paddingAngle={4}
                >
                  {riskPieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={32} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-card-header">
            <h3 className="panel-card-title">Department Risk Breakdown (10 Departments)</h3>
          </div>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={270}>
              <BarChart data={deptChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="department" interval={0} tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="High" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Medium" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Low" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="bottom-grid">
        <div className="panel-card">
          <div className="panel-card-header">
            <h3 className="panel-card-title">Attendance &amp; Marks Trend</h3>
          </div>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={MONTHLY_TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis domain={[50, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="avgAttendance"
                  name="Avg Attendance %"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="avgMarks"
                  name="Avg Marks %"
                  stroke="#0f172a"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-card-header">
            <h3 className="panel-card-title">
              <Bell size={18} /> Recent System Alerts
            </h3>
          </div>
          <div className="alerts-list">
            {alerts.slice(0, 5).map((alert) => (
              <div key={alert.id} className={`alert-row alert-${alert.severity}`}>
                <div className="alert-dot" />
                <div className="alert-body">
                  <div className="alert-top">
                    <strong>{alert.title}</strong>
                    <span>{alert.time}</span>
                  </div>
                  <p>{alert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


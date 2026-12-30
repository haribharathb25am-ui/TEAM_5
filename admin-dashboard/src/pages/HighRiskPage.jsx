import { useMemo, useState } from 'react';
import { AlertTriangle, Eye, UserCheck, UserX } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../context/DashboardContext';
import './HighRiskPage.css';

export default function HighRiskPage() {
  const { students, teacherMap, openStudentProfile } = useDashboard();
  const [onlyUnassigned, setOnlyUnassigned] = useState(false);
  const navigate = useNavigate();

  const highRiskStudents = useMemo(() => {
    return students
      .filter((s) => s.riskLevel === 'High')
      .filter((s) => (!onlyUnassigned ? true : !s.mentorId))
      .sort((a, b) => b.riskScore - a.riskScore);
  }, [students, onlyUnassigned]);

  const unassignedHighRiskCount = students.filter(
    (s) => s.riskLevel === 'High' && !s.mentorId
  ).length;

  return (
    <div className="high-risk-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">High Risk Student Management</h2>
          <p className="page-subtitle">
            Immediate attention required — monitor risk scores, warning indicators, and unassigned students.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => navigate('/mentor-allocation')}
        >
          <UserCheck size={16} />
          Allocate Mentors ({unassignedHighRiskCount} Unassigned)
        </button>
      </div>

      {unassignedHighRiskCount > 0 && (
        <div className="urgent-banner">
          <div className="urgent-banner-left">
            <AlertTriangle size={20} />
            <div>
              <strong>
                {unassignedHighRiskCount} High-Risk Student
                {unassignedHighRiskCount > 1 ? 's' : ''} Without a Mentor
              </strong>
              <p>
                Assign faculty mentors immediately to initiate academic support and attendance follow-up.
              </p>
            </div>
          </div>

          <label className="toggle-unassigned">
            <input
              type="checkbox"
              checked={onlyUnassigned}
              onChange={(e) => setOnlyUnassigned(e.target.checked)}
            />
            <span>Show unassigned only</span>
          </label>
        </div>
      )}

      <div className="high-risk-cards">
        {highRiskStudents.map((student) => {
          const mentor = student.mentorId ? teacherMap[student.mentorId] : null;
          const isUnassigned = !mentor;

          return (
            <div
              key={student.id}
              className={`risk-student-card ${isUnassigned ? 'unassigned-highlight' : ''}`}
            >
              <div className="risk-card-top">
                <div>
                  <div className="risk-card-badges">
                    <span className="badge badge-indigo">{student.id}</span>
                    <span className="badge badge-slate">{student.department}</span>
                    {isUnassigned && (
                      <span className="badge badge-high">
                        <UserX size={12} /> No Mentor
                      </span>
                    )}
                  </div>
                  <h3>{student.name}</h3>
                  <p>
                    {student.year} &bull; {student.semester}
                  </p>
                </div>

                <div className="risk-score-circle">
                  <strong>{student.riskScore}%</strong>
                  <span>Risk</span>
                </div>
              </div>

              <div className="risk-card-metrics">
                <div>
                  <span>Attendance</span>
                  <strong className={student.attendance < 75 ? 'text-danger' : ''}>
                    {student.attendance}%
                  </strong>
                </div>
                <div>
                  <span>GPA</span>
                  <strong>{student.gpa.toFixed(2)}</strong>
                </div>
                <div>
                  <span>Mentor</span>
                  <strong className={isUnassigned ? 'text-danger' : ''}>
                    {mentor ? mentor.name : 'Unassigned'}
                  </strong>
                </div>
              </div>

              <div className="risk-warnings-wrap">
                {student.warnings.map((w, idx) => (
                  <span key={idx} className="warning-tag">
                    <AlertTriangle size={12} /> {w}
                  </span>
                ))}
              </div>

              <div className="risk-card-actions">
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => openStudentProfile(student.id)}
                >
                  <Eye size={14} />
                  Open Profile
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => navigate('/mentor-allocation')}
                >
                  <UserCheck size={14} />
                  {mentor ? 'Reassign Mentor' : 'Assign Mentor'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


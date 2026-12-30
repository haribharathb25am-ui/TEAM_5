import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Mail,
  Phone,
  UserCheck,
  X,
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import './StudentProfileModal.css';

export default function StudentProfileModal() {
  const {
    selectedStudent,
    closeStudentProfile,
    teacherMap,
    supportCases,
  } = useDashboard();
  const navigate = useNavigate();

  if (!selectedStudent) return null;

  const mentor = selectedStudent.mentorId
    ? teacherMap[selectedStudent.mentorId]
    : null;

  const studentSupports = supportCases.filter(
    (c) => c.studentId === selectedStudent.id
  );

  const riskClass = `badge-${selectedStudent.riskLevel.toLowerCase()}`;

  return (
    <div className="modal-backdrop" onClick={closeStudentProfile}>
      <div
        className="profile-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="profile-modal-header">
          <div>
            <div className="modal-id-row">
              <span className="badge badge-indigo">{selectedStudent.id}</span>
              <span className={`badge ${riskClass}`}>
                {selectedStudent.riskLevel} Risk ({selectedStudent.riskScore}%)
              </span>
            </div>
            <h2>{selectedStudent.name}</h2>
            <p>
              {selectedStudent.department} &bull; {selectedStudent.year} &bull;{' '}
              {selectedStudent.semester}
            </p>
          </div>
          <button
            className="modal-close-icon"
            onClick={closeStudentProfile}
            aria-label="Close profile"
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-metrics-grid">
          <div className="modal-metric-box">
            <span>Attendance</span>
            <strong>{selectedStudent.attendance}%</strong>
          </div>
          <div className="modal-metric-box">
            <span>CGPA</span>
            <strong>{selectedStudent.gpa.toFixed(2)}</strong>
          </div>
          <div className="modal-metric-box">
            <span>Avg. Marks</span>
            <strong>{selectedStudent.marks}%</strong>
          </div>
          <div className="modal-metric-box">
            <span>Support Status</span>
            <strong>{selectedStudent.supportStatus}</strong>
          </div>
        </div>

        <div className="modal-section">
          <h4>Contact &amp; Assigned Mentor</h4>
          <div className="modal-info-row">
            <span>
              <Mail size={15} /> {selectedStudent.email}
            </span>
            <span>
              <Phone size={15} /> {selectedStudent.phone}
            </span>
          </div>
          <div className="modal-mentor-box">
            <UserCheck size={17} />
            {mentor ? (
              <span>
                Assigned Mentor: <strong>{mentor.name}</strong> ({mentor.department})
              </span>
            ) : (
              <span className="unassigned-text">
                No mentor assigned yet — urgent allocation recommended.
              </span>
            )}
          </div>
        </div>

        <div className="modal-section">
          <h4>Warning Indicators</h4>
          {selectedStudent.warnings.length > 0 ? (
            <ul className="warning-list">
              {selectedStudent.warnings.map((w, idx) => (
                <li key={idx}>
                  <AlertTriangle size={14} /> {w}
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted-note">No active academic warnings.</p>
          )}
        </div>

        <div className="modal-section">
          <h4>Recent Support Records ({studentSupports.length})</h4>
          {studentSupports.length > 0 ? (
            <div className="modal-support-list">
              {studentSupports.map((c) => (
                <div key={c.id} className="modal-support-item">
                  <div>
                    <strong>{c.type}</strong>
                    <p>{c.notes}</p>
                  </div>
                  <span className="badge badge-slate">{c.status}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted-note">No support interventions logged yet.</p>
          )}
        </div>

        <div className="profile-modal-actions">
          <button
            className="btn btn-outline"
            onClick={() => {
              closeStudentProfile();
              navigate('/academic-support');
            }}
          >
            Manage Support
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              closeStudentProfile();
              navigate('/mentor-allocation');
            }}
          >
            {mentor ? 'Reassign Mentor' : 'Assign Mentor'}
          </button>
        </div>
      </div>
    </div>
  );
}


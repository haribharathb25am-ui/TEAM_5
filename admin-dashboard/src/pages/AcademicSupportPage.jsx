import { useMemo, useState } from 'react';
import { Calendar, ClipboardPlus, HeartHandshake } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import './AcademicSupportPage.css';

const SUPPORT_TYPES = [
  'Tutoring',
  'Mentor Meeting',
  'Attendance Follow-up',
  'Counseling Referral',
];

const SUPPORT_STATUSES = ['Pending', 'In Progress', 'Completed'];

export default function AcademicSupportPage() {
  const {
    students,
    supportCases,
    createSupportCase,
    updateSupportCase,
    openStudentProfile,
  } = useDashboard();

  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [type, setType] = useState(SUPPORT_TYPES[0]);
  const [status, setStatus] = useState('Pending');
  const [followUpDate, setFollowUpDate] = useState('2027-01-08');
  const [notes, setNotes] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const studentMap = useMemo(() => {
    const map = {};
    students.forEach((s) => {
      map[s.id] = s;
    });
    return map;
  }, [students]);

  const filteredCases = useMemo(() => {
    if (statusFilter === 'All') return supportCases;
    return supportCases.filter((c) => c.status === statusFilter);
  }, [supportCases, statusFilter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!studentId || !notes.trim()) return;
    createSupportCase({
      studentId,
      type,
      status,
      followUpDate,
      notes: notes.trim(),
    });
    setNotes('');
  };

  return (
    <div className="academic-support-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Academic Support Management</h2>
          <p className="page-subtitle">
            Assign tutoring, mentor meetings, attendance follow-ups, and counseling referrals.
          </p>
        </div>
      </div>

      <div className="support-layout">
        <div className="panel-card">
          <div className="panel-card-header">
            <h3 className="panel-card-title">
              <ClipboardPlus size={18} /> Assign New Intervention
            </h3>
          </div>

          <form className="support-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="supStudent">Student</label>
              <select
                id="supStudent"
                className="select-control full-w"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.id}) — {s.riskLevel} Risk
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="supType">Support Type</label>
                <select
                  id="supType"
                  className="select-control full-w"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  {SUPPORT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="supStatus">Initial Status</label>
                <select
                  id="supStatus"
                  className="select-control full-w"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  {SUPPORT_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="supDate">Follow-up Date</label>
              <input
                id="supDate"
                type="date"
                className="input-control"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="supNotes">Intervention Notes</label>
              <textarea
                id="supNotes"
                rows={3}
                className="textarea-control"
                placeholder="Describe action plan, faculty contact, or counseling goals..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary full-w">
              Assign Academic Support
            </button>
          </form>
        </div>

        <div className="panel-card">
          <div className="panel-card-header">
            <h3 className="panel-card-title">
              <HeartHandshake size={18} /> Support Tracking ({filteredCases.length})
            </h3>
            <select
              className="select-control"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter support cases by status"
            >
              <option value="All">All Statuses</option>
              {SUPPORT_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="support-cases-list">
            {filteredCases.length === 0 ? (
              <div className="empty-state">No support cases in this status.</div>
            ) : (
              filteredCases.map((item) => {
                const student = studentMap[item.studentId];
                const badgeClass =
                  item.status === 'Completed'
                    ? 'badge-low'
                    : item.status === 'In Progress'
                    ? 'badge-indigo'
                    : 'badge-medium';

                return (
                  <div key={item.id} className="support-case-card">
                    <div className="case-top">
                      <div>
                        <div className="case-badges">
                          <span className="badge badge-slate">{item.id}</span>
                          <span className="badge badge-indigo">{item.type}</span>
                          <span className={`badge ${badgeClass}`}>{item.status}</span>
                        </div>
                        {student && (
                          <button
                            className="student-link-btn"
                            onClick={() => openStudentProfile(student.id)}
                          >
                            {student.name} ({student.department}) — Attendance:{' '}
                            {student.attendance}%
                          </button>
                        )}
                      </div>

                      <select
                        className="select-control status-updater"
                        value={item.status}
                        onChange={(e) =>
                          updateSupportCase(item.id, { status: e.target.value })
                        }
                        aria-label={`Update status for ${item.id}`}
                      >
                        {SUPPORT_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <p className="case-notes">{item.notes}</p>

                    <div className="case-footer">
                      <span>
                        <Calendar size={13} /> Follow-up: {item.followUpDate}
                      </span>
                      <span>Logged: {item.createdAt}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


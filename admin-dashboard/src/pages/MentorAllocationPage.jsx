import { useMemo, useState } from 'react';
import { CheckCircle2, Sparkles, UserCheck } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import './MentorAllocationPage.css';

export default function MentorAllocationPage() {
  const {
    students,
    teachers,
    teacherMap,
    mentorWorkload,
    assignMentor,
    openStudentProfile,
  } = useDashboard();

  const eligibleMentors = useMemo(
    () => teachers.filter((t) => t.mentorEligible),
    [teachers]
  );

  // Track selected mentor per student row
  const [selectedMentors, setSelectedMentors] = useState({});
  const [filterMode, setFilterMode] = useState('priority'); // priority | all | unassigned

  const displayStudents = useMemo(() => {
    return students
      .filter((s) => {
        if (filterMode === 'unassigned') return !s.mentorId;
        if (filterMode === 'priority') return s.riskLevel === 'High' || !s.mentorId;
        return true;
      })
      .sort((a, b) => {
        if (!a.mentorId && b.mentorId) return -1;
        if (a.mentorId && !b.mentorId) return 1;
        return b.riskScore - a.riskScore;
      });
  }, [students, filterMode]);

  const getRecommendedMentors = (studentDept) => {
    return [...eligibleMentors].sort((a, b) => {
      const aSame = a.department === studentDept ? 0 : 1;
      const bSame = b.department === studentDept ? 0 : 1;
      if (aSame !== bSame) return aSame - bSame;
      return (mentorWorkload[a.id] || 0) - (mentorWorkload[b.id] || 0);
    });
  };

  const handleAssign = (student) => {
    const orderedMentors = getRecommendedMentors(student.department);
    const chosenId =
      selectedMentors[student.id] ||
      student.mentorId ||
      (orderedMentors[0] ? orderedMentors[0].id : '');
    if (!chosenId) return;
    assignMentor(student.id, chosenId);
  };

  return (
    <div className="mentor-allocation-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Mentor Allocation</h2>
          <p className="page-subtitle">
            Pair high-risk and unassigned students with eligible faculty mentors based on department &amp; workload.
          </p>
        </div>

        <div className="allocation-tabs">
          <button
            className={`btn btn-sm ${
              filterMode === 'priority' ? 'btn-primary' : 'btn-outline'
            }`}
            onClick={() => setFilterMode('priority')}
          >
            Priority (High Risk / Unassigned)
          </button>
          <button
            className={`btn btn-sm ${
              filterMode === 'unassigned' ? 'btn-primary' : 'btn-outline'
            }`}
            onClick={() => setFilterMode('unassigned')}
          >
            Unassigned Only
          </button>
          <button
            className={`btn btn-sm ${
              filterMode === 'all' ? 'btn-primary' : 'btn-outline'
            }`}
            onClick={() => setFilterMode('all')}
          >
            All Students
          </button>
        </div>
      </div>

      <div className="allocation-layout">
        <div className="panel-card">
          <div className="panel-card-header">
            <h3 className="panel-card-title">
              <UserCheck size={18} /> Student Mentor Assignment
            </h3>
          </div>

          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Risk</th>
                  <th>Current Mentor</th>
                  <th>Select Mentor (Same Dept Recommended)</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {displayStudents.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="empty-state">
                      All students in this view have mentors assigned.
                    </td>
                  </tr>
                ) : (
                  displayStudents.map((student) => {
                    const currentMentor = student.mentorId
                      ? teacherMap[student.mentorId]
                      : null;
                    const orderedMentors = getRecommendedMentors(student.department);
                    const defaultMentorId =
                      selectedMentors[student.id] ||
                      student.mentorId ||
                      (orderedMentors[0]?.id ?? '');

                    const previewMentor = teacherMap[defaultMentorId];
                    const previewLoad = previewMentor
                      ? mentorWorkload[previewMentor.id] || 0
                      : 0;

                    return (
                      <tr key={student.id}>
                        <td>
                          <button
                            className="student-link-btn"
                            onClick={() => openStudentProfile(student.id)}
                          >
                            {student.name}
                          </button>
                          <div className="cell-sub">
                            {student.id} &bull; {student.department}
                          </div>
                        </td>
                        <td>
                          <span
                            className={`badge badge-${student.riskLevel.toLowerCase()}`}
                          >
                            {student.riskLevel} ({student.riskScore}%)
                          </span>
                        </td>
                        <td>
                          {currentMentor ? (
                            <span className="badge badge-indigo">
                              <CheckCircle2 size={12} /> {currentMentor.name}
                            </span>
                          ) : (
                            <span className="badge badge-high">Unassigned</span>
                          )}
                        </td>
                        <td>
                          <select
                            className="select-control mentor-select"
                            value={defaultMentorId}
                            onChange={(e) =>
                              setSelectedMentors((prev) => ({
                                ...prev,
                                [student.id]: e.target.value,
                              }))
                            }
                            aria-label={`Select mentor for ${student.name}`}
                          >
                            {orderedMentors.map((m) => {
                              const load = mentorWorkload[m.id] || 0;
                              const isSameDept = m.department === student.department;
                              return (
                                <option key={m.id} value={m.id}>
                                  {isSameDept ? '★ ' : ''}
                                  {m.name} ({m.department}) — {load}/{m.maxCapacity} load
                                </option>
                              );
                            })}
                          </select>
                          {previewMentor && (
                            <div className="mentor-hint">
                              {previewMentor.department === student.department && (
                                <span className="rec-tag">
                                  <Sparkles size={11} /> Same Dept
                                </span>
                              )}
                              <span>
                                Workload: {previewLoad}/{previewMentor.maxCapacity} students
                              </span>
                            </div>
                          )}
                        </td>
                        <td>
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleAssign(student)}
                          >
                            {currentMentor ? 'Reassign' : 'Assign'}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="panel-card workload-sidebar">
          <div className="panel-card-header">
            <h3 className="panel-card-title">Live Mentor Workload</h3>
          </div>
          <div className="workload-list">
            {eligibleMentors.map((mentor) => {
              const count = mentorWorkload[mentor.id] || 0;
              const pct = Math.min(100, Math.round((count / mentor.maxCapacity) * 100));
              const isFull = count >= mentor.maxCapacity;

              return (
                <div key={mentor.id} className="workload-item">
                  <div className="workload-item-top">
                    <div>
                      <strong>{mentor.name}</strong>
                      <span>{mentor.department}</span>
                    </div>
                    <span className={`badge ${isFull ? 'badge-medium' : 'badge-low'}`}>
                      {count} / {mentor.maxCapacity}
                    </span>
                  </div>
                  <div className="workload-track">
                    <div
                      className={`workload-progress ${isFull ? 'full' : ''}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}


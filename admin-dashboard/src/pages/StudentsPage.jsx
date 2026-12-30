import { useMemo, useState } from 'react';
import { Eye, Search } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { DEPARTMENTS } from '../data/mockData';
import './StudentsPage.css';

export default function StudentsPage() {
  const { students, teacherMap, openStudentProfile } = useDashboard();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students.filter((s) => {
      const matchesQuery =
        s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
      const matchesDept = deptFilter === 'All' || s.department === deptFilter;
      const matchesRisk = riskFilter === 'All' || s.riskLevel === riskFilter;
      return matchesQuery && matchesDept && matchesRisk;
    });
  }, [students, search, deptFilter, riskFilter]);

  return (
    <div className="students-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Student Management</h2>
          <p className="page-subtitle">
            Search, filter, and inspect student attendance, GPA, dropout risk, and mentor status.
          </p>
        </div>
      </div>

      <div className="panel-card">
        <div className="filter-toolbar">
          <div className="search-input-wrap">
            <Search size={17} />
            <input
              type="text"
              className="input-control"
              placeholder="Search by student name or ID (e.g. STU-20260014)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="select-control"
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            aria-label="Filter by department"
          >
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            className="select-control"
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            aria-label="Filter by risk level"
          >
            <option value="All">All Risk Levels</option>
            <option value="High">High Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="Low">Low Risk</option>
          </select>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Attendance</th>
                <th>GPA / Marks</th>
                <th>Dropout Risk</th>
                <th>Assigned Mentor</th>
                <th>Support</th>
                <th>Profile</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={9} className="empty-state">
                    No students found matching your search or filters.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => {
                  const mentor = student.mentorId
                    ? teacherMap[student.mentorId]
                    : null;
                  return (
                    <tr key={student.id}>
                      <td>
                        <span className="student-id-text">{student.id}</span>
                      </td>
                      <td>
                        <div className="cell-strong">{student.name}</div>
                        <div className="cell-sub">{student.year}</div>
                      </td>
                      <td>{student.department}</td>
                      <td>
                        <div className="att-cell">
                          <div className="att-track">
                            <div
                              className={`att-fill ${
                                student.attendance < 75 ? 'low' : 'ok'
                              }`}
                              style={{ width: `${student.attendance}%` }}
                            />
                          </div>
                          <span>{student.attendance}%</span>
                        </div>
                      </td>
                      <td>
                        <div className="cell-strong">{student.gpa.toFixed(2)}</div>
                        <div className="cell-sub">{student.marks}% marks</div>
                      </td>
                      <td>
                        <span
                          className={`badge badge-${student.riskLevel.toLowerCase()}`}
                        >
                          {student.riskLevel} ({student.riskScore}%)
                        </span>
                      </td>
                      <td>
                        {mentor ? (
                          <span className="mentor-assigned">{mentor.name}</span>
                        ) : (
                          <span className="mentor-unassigned">Unassigned</span>
                        )}
                      </td>
                      <td>
                        <span className="badge badge-slate">
                          {student.supportStatus}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => openStudentProfile(student.id)}
                        >
                          <Eye size={14} />
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="table-count-bar">
          Showing {filteredStudents.length} of {students.length} students
        </div>
      </div>
    </div>
  );
}


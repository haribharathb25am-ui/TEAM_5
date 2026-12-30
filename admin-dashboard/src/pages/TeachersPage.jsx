import { useMemo, useState } from 'react';
import { Mail, Phone, Search, Users } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { DEPARTMENTS } from '../data/mockData';
import './TeachersPage.css';

export default function TeachersPage() {
  const { teachers, mentorWorkload, students } = useDashboard();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [eligibilityFilter, setEligibilityFilter] = useState('All');

  const filteredTeachers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return teachers.filter((t) => {
      const matchesQuery =
        t.name.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.department.toLowerCase().includes(q);
      const matchesDept = deptFilter === 'All' || t.department === deptFilter;
      const matchesElig =
        eligibilityFilter === 'All' ||
        (eligibilityFilter === 'Eligible' && t.mentorEligible) ||
        (eligibilityFilter === 'NotEligible' && !t.mentorEligible);
      return matchesQuery && matchesDept && matchesElig;
    });
  }, [teachers, search, deptFilter, eligibilityFilter]);

  return (
    <div className="teachers-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Teacher &amp; Mentor Directory</h2>
          <p className="page-subtitle">
            View faculty contact information, mentor eligibility, and current student workload.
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
              placeholder="Search teachers by name, ID, or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="select-control"
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            aria-label="Filter teachers by department"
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
            value={eligibilityFilter}
            onChange={(e) => setEligibilityFilter(e.target.value)}
            aria-label="Filter by mentor eligibility"
          >
            <option value="All">All Faculty</option>
            <option value="Eligible">Mentor Eligible</option>
            <option value="NotEligible">Not Eligible</option>
          </select>
        </div>

        <div className="teachers-grid">
          {filteredTeachers.length === 0 ? (
            <div className="empty-state">
              No teachers match your search criteria.
            </div>
          ) : (
            filteredTeachers.map((teacher) => {
              const assignedCount = mentorWorkload[teacher.id] || 0;
              const assignedStudents = students.filter(
                (s) => s.mentorId === teacher.id
              );
              const capacityPct =
                teacher.maxCapacity > 0
                  ? Math.min(100, Math.round((assignedCount / teacher.maxCapacity) * 100))
                  : 0;

              return (
                <div key={teacher.id} className="teacher-card">
                  <div className="teacher-card-top">
                    <div>
                      <span className="badge badge-indigo">{teacher.department}</span>
                      <h3>{teacher.name}</h3>
                      <p className="teacher-role">
                        {teacher.designation} &bull; {teacher.id}
                      </p>
                    </div>
                    <span
                      className={`badge ${
                        teacher.mentorEligible ? 'badge-low' : 'badge-slate'
                      }`}
                    >
                      {teacher.mentorEligible ? 'Mentor Eligible' : 'Non-Mentor'}
                    </span>
                  </div>

                  <div className="teacher-contact">
                    <span>
                      <Mail size={14} /> {teacher.email}
                    </span>
                    <span>
                      <Phone size={14} /> {teacher.phone}
                    </span>
                  </div>

                  {teacher.mentorEligible ? (
                    <div className="workload-box">
                      <div className="workload-header">
                        <span>
                          <Users size={14} /> Assigned Students
                        </span>
                        <strong>
                          {assignedCount} / {teacher.maxCapacity}
                        </strong>
                      </div>
                      <div className="workload-bar">
                        <div
                          className={`workload-fill ${
                            assignedCount >= teacher.maxCapacity ? 'full' : ''
                          }`}
                          style={{ width: `${capacityPct}%` }}
                        />
                      </div>
                      {assignedStudents.length > 0 && (
                        <div className="mentee-chips">
                          {assignedStudents.map((s) => (
                            <span key={s.id} className="mentee-chip">
                              {s.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="workload-box disabled">
                      <span>Not assigned to student mentorship</span>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}


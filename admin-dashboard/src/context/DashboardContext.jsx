import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_ALERTS,
  INITIAL_STUDENTS,
  INITIAL_SUPPORT_CASES,
  INITIAL_TEACHERS,
} from '../data/mockData';

const STORAGE_KEYS = {
  students: 'edutrack_admin_students_v2',
  teachers: 'edutrack_admin_teachers_v2',
  supports: 'edutrack_admin_supports_v2',
  alerts: 'edutrack_admin_alerts_v2',
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [students, setStudents] = useState(() =>
    loadFromStorage(STORAGE_KEYS.students, INITIAL_STUDENTS)
  );
  const [teachers] = useState(() =>
    loadFromStorage(STORAGE_KEYS.teachers, INITIAL_TEACHERS)
  );
  const [supportCases, setSupportCases] = useState(() =>
    loadFromStorage(STORAGE_KEYS.supports, INITIAL_SUPPORT_CASES)
  );
  const [alerts, setAlerts] = useState(() =>
    loadFromStorage(STORAGE_KEYS.alerts, INITIAL_ALERTS)
  );
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.students, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.teachers, JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.supports, JSON.stringify(supportCases));
  }, [supportCases]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.alerts, JSON.stringify(alerts));
  }, [alerts]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__eduToastTimer);
    window.__eduToastTimer = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  const teacherMap = useMemo(() => {
    const map = {};
    teachers.forEach((t) => {
      map[t.id] = t;
    });
    return map;
  }, [teachers]);

  const mentorWorkload = useMemo(() => {
    const counts = {};
    teachers.forEach((t) => {
      counts[t.id] = 0;
    });
    students.forEach((s) => {
      if (s.mentorId && counts[s.mentorId] !== undefined) {
        counts[s.mentorId] += 1;
      }
    });
    return counts;
  }, [teachers, students]);

  const assignMentor = (studentId, teacherId) => {
    const student = students.find((s) => s.id === studentId);
    const teacher = teacherMap[teacherId];
    if (!student || !teacher) return;

    const actionWord = student.mentorId ? 'reassigned' : 'assigned';

    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, mentorId: teacherId } : s))
    );

    const newAlert = {
      id: `ALT-${Date.now()}`,
      title: `Mentor ${actionWord === 'assigned' ? 'Assigned' : 'Reassigned'}`,
      description: `${teacher.name} ${actionWord} to ${student.name} (${student.id}).`,
      severity: 'low',
      time: 'Just now',
    };
    setAlerts((prev) => [newAlert, ...prev.slice(0, 9)]);
    showToast(`Success: ${teacher.name} ${actionWord} to ${student.name}.`);
  };

  const createSupportCase = ({ studentId, type, status, followUpDate, notes }) => {
    const student = students.find((s) => s.id === studentId);
    if (!student) return;

    const newCase = {
      id: `SUP-${Math.floor(100 + Math.random() * 900)}`,
      studentId,
      type,
      status,
      followUpDate,
      notes,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setSupportCases((prev) => [newCase, ...prev]);
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, supportStatus: status } : s))
    );

    const newAlert = {
      id: `ALT-${Date.now()}`,
      title: `${type} Scheduled`,
      description: `${type} (${status}) logged for ${student.name} (${student.id}).`,
      severity: 'medium',
      time: 'Just now',
    };
    setAlerts((prev) => [newAlert, ...prev.slice(0, 9)]);
    showToast(`${type} assigned to ${student.name}.`);
  };

  const updateSupportCase = (caseId, updates) => {
    let targetStudentId = null;
    setSupportCases((prev) =>
      prev.map((c) => {
        if (c.id === caseId) {
          targetStudentId = c.studentId;
          return { ...c, ...updates };
        }
        return c;
      })
    );

    if (updates.status && targetStudentId) {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === targetStudentId ? { ...s, supportStatus: updates.status } : s
        )
      );
    }
    showToast('Support case updated and saved.');
  };

  const resetDemoData = () => {
    setStudents(INITIAL_STUDENTS);
    setSupportCases(INITIAL_SUPPORT_CASES);
    setAlerts(INITIAL_ALERTS);
    showToast('Demo data restored to initial state.');
  };

  const selectedStudent = useMemo(
    () => students.find((s) => s.id === selectedStudentId) || null,
    [students, selectedStudentId]
  );

  return (
    <DashboardContext.Provider
      value={{
        students,
        teachers,
        teacherMap,
        mentorWorkload,
        supportCases,
        alerts,
        selectedStudent,
        openStudentProfile: (id) => setSelectedStudentId(id),
        closeStudentProfile: () => setSelectedStudentId(null),
        assignMentor,
        createSupportCase,
        updateSupportCase,
        resetDemoData,
        toast,
        showToast,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error('useDashboard must be used inside DashboardProvider');
  return ctx;
}


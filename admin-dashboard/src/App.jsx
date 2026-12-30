import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DashboardProvider } from './context/DashboardContext';
import Layout from './components/Layout';
import OverviewPage from './pages/OverviewPage';
import StudentsPage from './pages/StudentsPage';
import TeachersPage from './pages/TeachersPage';
import HighRiskPage from './pages/HighRiskPage';
import MentorAllocationPage from './pages/MentorAllocationPage';
import AcademicSupportPage from './pages/AcademicSupportPage';

export default function App() {
  return (
    <DashboardProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<OverviewPage />} />
            <Route path="students" element={<StudentsPage />} />
            <Route path="teachers" element={<TeachersPage />} />
            <Route path="high-risk" element={<HighRiskPage />} />
            <Route path="mentor-allocation" element={<MentorAllocationPage />} />
            <Route path="academic-support" element={<AcademicSupportPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DashboardProvider>
  );
}


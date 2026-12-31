import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import { ToastProvider } from './components/Toast.jsx';
import Layout from './components/Layout.jsx';
import { Loading } from './components/Bits.jsx';

import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Languages from './pages/Languages.jsx';
import LanguageDetail from './pages/LanguageDetail.jsx';
import CourseDetail from './pages/CourseDetail.jsx';
import LessonPlayer from './pages/LessonPlayer.jsx';
import ProgressPage from './pages/ProgressPage.jsx';
import Achievements from './pages/Achievements.jsx';
import Community from './pages/Community.jsx';
import PostDetail from './pages/PostDetail.jsx';
import Profile from './pages/Profile.jsx';

function Protected({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <Loading text="正在加载你的学习空间…" />;
  if (!user) return <Navigate to="/welcome" replace state={{ from: location.pathname }} />;
  return children;
}

function PublicOnly({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  if (user) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="/welcome" element={<PublicOnly><Landing /></PublicOnly>} />
        <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
        <Route path="/register" element={<PublicOnly><Register /></PublicOnly>} />

        <Route path="/" element={<Protected><Layout /></Protected>}>
          <Route index element={<Dashboard />} />
          <Route path="languages" element={<Languages />} />
          <Route path="languages/:code" element={<LanguageDetail />} />
          <Route path="courses/:id" element={<CourseDetail />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="achievements" element={<Achievements />} />
          <Route path="community" element={<Community />} />
          <Route path="community/:id" element={<PostDetail />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        <Route path="/lessons/:id" element={<Protected><LessonPlayer /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ToastProvider>
  );
}

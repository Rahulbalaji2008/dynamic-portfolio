import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import Loader from '../components/Loader.jsx';
import ProtectedRoute from '../components/ProtectedRoute.jsx';

const Home = lazy(() => import('../pages/Home.jsx'));
const About = lazy(() => import('../pages/About.jsx'));
const Projects = lazy(() => import('../pages/Projects.jsx'));
const Skills = lazy(() => import('../pages/Skills.jsx'));
const Contact = lazy(() => import('../pages/Contact.jsx'));
const Admin = lazy(() => import('../pages/Admin.jsx'));
const NotFound = lazy(() => import('../pages/NotFound.jsx'));

export default function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/dashboard" element={<ProtectedRoute><Admin dashboard /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

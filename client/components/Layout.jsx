import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import ScrollTop from './ScrollTop.jsx';

export default function Layout() {
  return (
    <div className="mesh min-h-screen text-slate-50 light:bg-slate-50 light:text-slate-950">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollTop />
    </div>
  );
}

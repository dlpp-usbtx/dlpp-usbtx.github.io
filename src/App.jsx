import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Blog from './pages/Blog';
import Project from './pages/Project';
import Research from './pages/Research';
import Contact from './pages/Contact';

export default function App() {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col text-base md:text-[17px] leading-relaxed">
        <Navbar />
        <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/writing" element={<Blog />} />
            <Route path="/project" element={<Project />} />
            <Route path="/research" element={<Research />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <footer className="max-w-3xl w-full mx-auto px-6 py-8 border-t border-neutral-100 text-sm text-neutral-500 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span>© {new Date().getFullYear()} Phu Do.</span>
          <span>Created: 31/12/2026</span>
        </footer>
      </div>
    </HashRouter>
  );
}
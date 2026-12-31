import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'ABOUT' },
  { to: '/writing', label: 'WRITING' },
  { to: '/project', label: 'PROJECT' },
  { to: '/research', label: 'RESEARCH' },
  { to: '/contact', label: 'CONTACT' },
];

export default function Navbar() {
  return (
    <header className="w-full border-b border-neutral-100">
      <div className="max-w-3xl w-full mx-auto px-6 py-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <NavLink
          to="/"
          className="text-2xl md:text-2xl font-serif font-normal tracking-tight text-neutral-900"
        >
          Phu Do
        </NavLink>

        <nav className="flex flex-wrap items-center gap-6 text-base tracking-wider uppercase">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive
                  ? 'text-blue-700 font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900 font-medium transition-colors'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
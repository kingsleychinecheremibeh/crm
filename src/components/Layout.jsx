import { Link, NavLink } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex">
      <aside className="hidden md:block w-64 bg-black text-white p-4">
        <h1 className="font-bold mb-6">CRM Lite</h1>
        <Nav />
      </aside>

      <main className="flex-1 bg-gray-100 text-gray-900">
        <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-6">
          <MobileNav />
          {children}
        </div>
      </main>
    </div>
  );
}

function Nav() {
  return (
    <nav className="flex flex-col gap-2">
      <NavLink to="/" className={({isActive}) => isActive ? 'font-semibold text-white' : 'text-gray-300'}>Dashboard</NavLink>
      <NavLink to="/contacts" className={({isActive}) => isActive ? 'font-semibold text-white' : 'text-gray-300'}>Contacts</NavLink>
      <NavLink to="/pipeline" className={({isActive}) => isActive ? 'font-semibold text-white' : 'text-gray-300'}>Pipeline</NavLink>
      <NavLink to="/settings" className={({isActive}) => isActive ? 'font-semibold text-white' : 'text-gray-300'}>Settings</NavLink>
    </nav>
  );
}

function MobileNav() {
  return (
    <nav className="md:hidden flex justify-around mb-4 bg-white p-2 rounded shadow">
      <NavLink to="/" className={({isActive}) => isActive ? 'text-gray-900' : 'text-gray-600'}>🏠</NavLink>
      <NavLink to="/contacts" className={({isActive}) => isActive ? 'text-gray-900' : 'text-gray-600'}>👤</NavLink>
      <NavLink to="/pipeline" className={({isActive}) => isActive ? 'text-gray-900' : 'text-gray-600'}>📊</NavLink>
      <NavLink to="/settings" className={({isActive}) => isActive ? 'text-gray-900' : 'text-gray-600'}>⚙️</NavLink>
    </nav>
  );
}

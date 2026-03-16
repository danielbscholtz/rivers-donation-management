import { Link, Outlet } from 'react-router-dom';

const navItems = [
  { to: '/integrations', label: 'Integrations' },
  { to: '/import-inbox', label: 'Import Inbox' },
  { to: '/accounting-mapping', label: 'Accounting Mapping' },
  { to: '/reports/weekly-donations', label: 'Weekly Donations' },
];

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-slate-900 px-6 py-4 text-white shadow">
        <h1 className="text-xl font-semibold">Rivers Donation Admin</h1>
      </header>
      <div className="mx-auto flex max-w-6xl gap-6 px-6 py-8">
        <nav className="w-64 rounded-lg bg-white p-4 shadow">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link className="block rounded px-3 py-2 hover:bg-slate-100" to={item.to}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <main className="flex-1 rounded-lg bg-white p-6 shadow">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

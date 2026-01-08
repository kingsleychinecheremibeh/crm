import { useContext, useState } from "react";
import { CRMContext } from "../context/CRMContext";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { state } = useContext(CRMContext);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function onSearch() {
    const q = query.trim();
    navigate(`/contacts${q ? `?q=${encodeURIComponent(q)}` : ""}`);
  }

  return (
    <div className="w-full">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-gray-600">Overview of your contacts and deals</p>
        </div>

        <button onClick={onSearch} className="bg-black text-white px-4 py-2 mx-3 rounded">Search Contacts/Deals</button>
      </header>

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Link to="/contacts" className="block">
          <Stat title="Contacts" value={state.contacts.length} />
        </Link>
        <Link to="/pipeline" className="block">
          <Stat title="Deals" value={state.deals.length} />
        </Link>
        <Link to="/pipeline" className="block">
          <Stat title="Pipeline Value" value={`$${state.deals.reduce((a, d) => a + (d.value || 0), 0)}`} />
        </Link>
      </div>

      <div className="flex gap-4 mb-6">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search contacts or deals"
          className="flex-1 p-2 border rounded"
        />
        <button onClick={onSearch} className="bg-black text-white px-4 rounded">Search</button>
      </div>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="bg-white p-6 rounded shadow">Contact list or summary goes here</div>
        <div className="bg-white p-6 rounded shadow">Recent activity and notes</div>
      </section>
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

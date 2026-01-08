import { useContext, useState } from "react";
import { CRMContext } from "../../context/CRMContext.js";

const stages = ["lead", "qualified", "negotiation", "won"];

export default function DealCard() {
  const { dispatch } = useContext(CRMContext);
  const [form, setForm] = useState({
    title: "",
    value: "",
    stage: "lead"
  });

  function submit(e) {
    e.preventDefault();

    dispatch({
      type: "ADD_DEAL",
      payload: {
        id: crypto.randomUUID(),
        title: form.title,
        value: Number(form.value),
        stage: form.stage
      }
    });

    setForm({ title: "", value: "", stage: "Lead"});
  }

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow mb-4 flex flex-col gap-2">
      <h3 className="font-bold">Add New Deal</h3>

      <input className="border p-2 rounded" placeholder="Deal title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value})} required />
      <input className="border p-2 rounded" type="number" placeholder="Deal value" value={form.value} onChange={e => setForm({ ...form, value: e.target.value})} required />
      <select className="border p-2 rounded" value={form.stage} onChange={e => setForm({ ...form, stage: e.target.value})}>
        {stages.map(s => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <button className="bg-black text-white p-2 rounded" type="submit">Add Deal</button>
    </form>
  )
}
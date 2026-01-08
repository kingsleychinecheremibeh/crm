import { useContext, useState } from "react";
import { CRMContext } from "../../context/CRMContext.js";

export default function ContactForm() {
  const { dispatch } = useContext(CRMContext);
   const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
   });

   function handleSumbit(e) {
    e.preventDefault();

    dispatch({
      type: "ADD_CONTACT",
      payload: {
        id: crypto.randomUUID(),
        ...form
      }
    });

    setForm({ name: "", email: "", phone: ""});
   }

   return (
    <form onSubmit={handleSumbit} className="bg-white p-4 rounded shadow mb-4 grid gap-2">
      <h3 className="font-bold">Add New Contact</h3>
      <input className="border p-2 rounded" placeholder="Name" value={form.name} onChange={E => setForm({ ...form, name: E.target.value})} required />
      <input className="border p-2 rounded" type="email" placeholder="Email" value={form.email} onChange={E => setForm({ ...form, email: E.target.value})} required /> 
      <input className="border p-2 rounded" type="tel" placeholder="Phone" value={form.phone} onChange={E => setForm({ ...form, phone: E.target.value})} required />
      <button className="bg-black text-white p-2 rounded" type="submit">Add Contact</button>
    </form>
   )
}
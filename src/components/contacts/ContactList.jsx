import {  useContext } from "react";
import { CRMContext } from "../../context/CRMContext.js";
import ContactForm from "./ContactForm.jsx";
import ContactCard from "./ContactCard.jsx";

export default function ContactList() {
  const { state } = useContext(CRMContext);

  return (
    <div className="max-w-3xl mx-auto text-gray-900">
      <h2 className="text-xl font-bold mb-4">Contact List</h2>
      <ContactForm />

      {/*lists of contacts*/}
      {state.contacts.length === 0 ? (
        <p className="text-gray-500 mt-4">No contacts available.</p>
      ) : (
        <div className="grid gap-3 mt-4">
          {state.contacts.map(contact => (
            <ContactCard key={contact.id} contact={contact} />
          ))}
        </div>
      )}
    </div>
  )
}
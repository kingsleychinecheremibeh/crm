import { useParams, Link } from 'react-router-dom';
import {  useContext } from 'react';
import { CRMContext } from '../../context/CRMContext.js';

export default function ContactDetails() {
  const { id } = useParams();
  
  const { state } = useContext(CRMContext);

  const contact = state.contacts.find(c => c.id === id);

  if (!contact) {
    return <p>Contact not found</p>;
  }

  return (
    <div className='bg-white p-4 rounded shadow max-w-md text-gray-900'>
      <h2 className='text-xl font-bold mb-2'>{contact.name}</h2>
      <p className='text-sm mb-1'>{contact.email}</p>
      <p className='text-sm mb-1'>{contact.phone}</p>

      <Link to="/contacts" className='text-blue-500 hover:underline mt-4 inline-block'>Back to Contacts</Link>
    </div>
  );
}
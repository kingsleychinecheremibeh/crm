import { Link } from 'react-router-dom';

export default function ContactCard({ contact }) {
  return (
    <Link to={`/contacts/${contact.id}`} className="block p-3 bg-white rounded shadow hover:bg-gray-50 mb-4">
      <p className='font-bold'>{contact.name}</p>
      <p className='text-sm'>{contact.email}</p>
      <p className='text-sm'>{contact.phone}</p>
    </Link>
  );
}
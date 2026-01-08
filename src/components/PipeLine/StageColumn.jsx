export default function StageColumn({ stage, deals, onMove }) {
  return (
    <div className="bg-gray-200 p-3 rounded">
      <h3 className="font-bold mb-3">{stage}</h3>

      {deals.map(deal => (
        <div key={deal.id} onClick={() => onMove(deal)} className="bg-white p-2 mb-2 rounded shadow cursor-pointer">
          <p className="font-semibold">{deal.title}</p>
          <p className="text-sm text-gray-600">${deal.value}</p>
        </div>
      
      ))}
    </div>
  );
}
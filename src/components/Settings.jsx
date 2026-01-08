export default function Settings() {
  function resetCRM() {
    if(confirm("Are you sure you want to reset all CRM data? This action cannot be undone.")) {
      localStorage.removeItem("crm-data");
      window.location.reload();
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Settings</h2>

      <div className="flex flex-col gap-3">
        <button onClick={resetCRM} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">Reset All Data</button>
      </div>
    </div>
  )
}
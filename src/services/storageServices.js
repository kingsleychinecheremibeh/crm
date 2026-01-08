const STORAGE_KEY = "crm_lite_data";

export function loadCRMData() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveCRMData(contacts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

export function resetCRMData() {
  localStorage.removeItem(STORAGE_KEY);
}
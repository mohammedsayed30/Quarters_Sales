const API_BASE = process.env.REACT_APP_API_BASE_URL || 'http://127.0.0.1:8080/api';

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Network error');
  }
  return response.json();
};

export const fetchSalesData = async () => {
  const response = await fetch(`${API_BASE}/sales-data`);
  return handleResponse(response);
};

export const createSalesRecord = async (data) => {
  const response = await fetch(`${API_BASE}/sales-data`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return handleResponse(response);
};

export const updateSalesRecord = async (id, data) => {
  const response = await fetch(`${API_BASE}/sales-data/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return handleResponse(response);
};

export const deleteSalesRecord = async (id) => {
  const response = await fetch(`${API_BASE}/sales-data/${id}`, {
    method: 'DELETE'
  });
  return handleResponse(response);
};
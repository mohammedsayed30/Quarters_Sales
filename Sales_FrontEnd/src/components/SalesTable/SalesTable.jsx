import React, { useState } from 'react';
import {
  createSalesRecord,
  updateSalesRecord,
  deleteSalesRecord
} from '../../services/api';

const SalesTable = ({ data, onDataChange }) => {
  const [newRow, setNewRow] = useState({
    product_name: '',
    q1_sales: '',
    q2_sales: '',
    q3_sales: '',
    q4_sales: '',
    target: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [editingRow, setEditingRow] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiMessage, setApiMessage] = useState({ text: '', type: '' });

  const handleChange = (field, value, id = null) => {
    if (id === null) {
      setNewRow({ ...newRow, [field]: value });
    } else {
      setEditingRow({ ...editingRow, [field]: value });
    }
  };

  const handleAdd = async () => {
    setLoading(true);
    try {
      await createSalesRecord(newRow);
      setApiMessage({ text: 'Product added!', type: 'success' });
      setNewRow({
        product_name: '',
        q1_sales: '',
        q2_sales: '',
        q3_sales: '',
        q4_sales: '',
        target: ''
      });
      await onDataChange();
    } catch (error) {
      setApiMessage({ text: 'The inputs are not valid', type: 'error' });
    }
    setTimeout(() => {
      setApiMessage({ text: '', type: '' });
    }, 4000);
    setLoading(false);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setEditingRow({ ...item });
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditingRow({});
  };

  const handleUpdate = async (id) => {
    setLoading(true);
    try {
      await updateSalesRecord(id, editingRow);
      setApiMessage({ text: 'Product updated!', type: 'success' });
      setEditingId(null);
      setEditingRow({});
      await onDataChange();
      setTimeout(() => {
        setApiMessage({ text: '', type: '' });
      }, 4000);
    } catch (error) {
      setApiMessage({ text: 'Product could not be updated!', type: 'error' });
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await deleteSalesRecord(id);
      setApiMessage({ text: 'Product deleted!', type: 'success' });
      await onDataChange();
    } catch (error) {
      setApiMessage({ text: 'Product could not be deleted!', type: 'error' });
    }
    setTimeout(() => {
      setApiMessage({ text: '', type: '' });
    }, 4000);
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-4 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-semibold mb-4 text-center">Sales Data</h2>

      {apiMessage.text && (
        <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded shadow-lg text-white transition-all duration-300 ${
          apiMessage.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        }`}>
          {apiMessage.text}
          <button className="ml-4 text-xl font-bold" onClick={() => setApiMessage({ text: '', type: '' })}>×</button>
        </div>
      )}

      {loading && (
        <div className="flex justify-center items-center my-4">
          <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      <div className="w-full overflow-x-auto rounded-lg border border-gray-200 shadow-sm max-w-full sm:overflow-visible">
        <table className="w-full text-sm text-left text-gray-600 border-collapse">
          <thead className="text-xs uppercase bg-gray-100 text-gray-700">
            <tr>
              {['Product Name', 'Q1', 'Q2', 'Q3', 'Q4', 'Target', 'Actions'].map((label) => (
                <th key={label} className="px-4 py-2 border border-gray-200">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="border-t">
                {['product_name', 'q1_sales', 'q2_sales', 'q3_sales', 'q4_sales', 'target'].map((field) => (
                  <td key={field} className="px-4 py-2 border border-gray-200">
                    {editingId === item.id ? (
                      <input
                        type={field === 'product_name' ? 'text' : 'number'}
                        className="border rounded px-2 py-1 w-full"
                        value={editingRow[field]}
                        onChange={(e) => handleChange(field, e.target.value, item.id)}
                      />
                    ) : (
                      field === 'product_name' ? item[field] : parseFloat(item[field]).toFixed(2)
                    )}
                  </td>
                ))}
                <td className="px-4 py-2 border border-gray-200">
                  {editingId === item.id ? (
                    <div className="flex gap-2">
                      <button onClick={() => handleUpdate(item.id)} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                        Save
                      </button>
                      <button onClick={handleCancel} className="bg-gray-300 text-black px-3 py-1 rounded hover:bg-gray-400">
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(item)} className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(item.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}

            {/* Add New Row */}
            <tr className="bg-gray-50 border-t">
              {['product_name', 'q1_sales', 'q2_sales', 'q3_sales', 'q4_sales', 'target'].map((field) => (
                <td key={field} className="px-4 py-2 border border-gray-200">
                  <input
                    type={field === 'product_name' ? 'text' : 'number'}
                    maxLength={field === 'product_name' ? 40 : undefined}
                    min={field !== 'product_name' ? 0 : undefined}
                    max={field !== 'product_name' ? 1000000 : undefined}
                    step={field !== 'product_name' ? '0.01' : undefined}
                    className="border rounded px-2 py-1 w-full"
                    value={newRow[field]}
                    onChange={(e) =>
                      handleChange(field, field === 'product_name' ? e.target.value : parseFloat(e.target.value) || '')
                    }
                  />
                </td>
              ))}
              <td className="px-4 py-2 border border-gray-200">
                <button onClick={handleAdd} className="bg-green-500 text-white px-12 py-2 rounded hover:bg-green-800">
                  Add
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesTable;

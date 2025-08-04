import SalesTable from './components/SalesTable/SalesTable';
import BarChart3D from './components/BarChart3D/BarChart3D';
import ChartTypeSelector from './components/ChartTypeSelector/ChartTypeSelector';
import { useEffect, useState } from 'react';
import { fetchSalesData } from './services/api';

function App() {
  const [salesData, setSalesData] = useState([]);
  const [chartType, setChartType] = useState('quarterly');

  // Function to reload sales data
  const loadData = async () => {
    try {
      const result = await fetchSalesData();
      setSalesData(result);
      console.log('Fetched salesData:', result); 
    } catch (error) {
      console.error('Error fetching sales data:', error);
    }
  };

  // Initial load on component mount
  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4 space-y-10">
      {/* Table Component */}
      <div className="bg-white rounded-lg shadow p-4">
        <SalesTable data={salesData} onDataChange={loadData} />
      </div>

      {/* 3D Chart Component */}
      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="text-xl font-semibold mb-4 text-center">3D Sales Chart</h2>
        <ChartTypeSelector
          selectedChartType={chartType}
          onChartTypeChange={setChartType}
        />
        <div className="h-[600px] w-full relative">
          <BarChart3D data={salesData} chartType={chartType} />
        </div>
      </div>
    </div>
  );
}

export default App;
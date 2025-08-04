import React from 'react';

const ChartTypeSelector = ({ selectedChartType, onChartTypeChange }) => {
  const chartTypes = [
    { value: 'quarterly', label: 'Quarterly Sales' },
    { value: 'performance', label: 'Performance vs Targets' },
    { value: 'product', label: 'Product Comparison' },
  ];

  return (
    <div className="flex flex-col items-start space-y-1 mb-4">
      <label htmlFor="chart-type" className="text-sm font-medium text-gray-700">
        Select Chart Type:
      </label>
      <select
        id="chart-type"
        value={selectedChartType}
        onChange={(e) => onChartTypeChange(e.target.value)}
        className="block w-full sm:w-64 px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
      >
        {chartTypes.map((type) => (
          <option key={type.value} value={type.value}>
            {type.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ChartTypeSelector;

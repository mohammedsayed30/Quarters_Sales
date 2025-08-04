import React, { useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';

const BarChart3D = ({ data, chartType }) => {
  const barWidth = 1;
  const barSpacing = 2;
  const [hovered, setHovered] = useState(null); // { barIdx, idx }

  // Get max value across all data for normalization
  const maxVal = useMemo(() => {
    if (chartType === 'quarterly') {
      return Math.max(
        ...['q1_sales', 'q2_sales', 'q3_sales', 'q4_sales'].map(q =>
          data.reduce((acc, item) => acc + Number(item[q] || 0), 0)
        )
      );
    }
    if (chartType === 'performance') {
      const totalSales = data.reduce(
        (acc, item) => acc + ['q1_sales', 'q2_sales', 'q3_sales', 'q4_sales'].reduce((a, q) => a + Number(item[q] || 0), 0),
        0
      );
      const totalTarget = data.reduce((acc, item) => acc + Number(item.target || 0), 0);
      return Math.max(totalSales, totalTarget);
    }
    return Math.max(...data.flatMap(item => [
      Number(item.q1_sales) || 0,
      Number(item.q2_sales) || 0,
      Number(item.q3_sales) || 0,
      Number(item.q4_sales) || 0
    ]));
  }, [data, chartType]);

  const bars = useMemo(() => {
    if (chartType === 'quarterly') {
      const totals = ['q1_sales', 'q2_sales', 'q3_sales', 'q4_sales'].map(q =>
        data.reduce((acc, item) => acc + Number(item[q] || 0), 0)
      );
      return totals.map((val, i) => ({
        label: `Q${i + 1}`,
        values: [(val / maxVal) * 10],
        rawValues: [val],
        color: '#60a5fa',
        x: i * barSpacing * 2
      }));
    }
    if (chartType === 'performance') {
      const totalSales = data.reduce(
        (acc, item) => acc + ['q1_sales', 'q2_sales', 'q3_sales', 'q4_sales'].reduce((a, q) => a + Number(item[q] || 0), 0),
        0
      );
      const totalTarget = data.reduce((acc, item) => acc + Number(item.target || 0), 0);
      return [
        {
          label: 'Total Sales',
          values: [(totalSales / maxVal) * 10],
          rawValues: [totalSales],
          color: '#34d399',
          x: 0
        },
        {
          label: 'Target',
          values: [(totalTarget / maxVal) * 10],
          rawValues: [totalTarget],
          color: 'red',
          x: barSpacing * 2
        }
      ];
    }
    return data.map((item, i) => {
      const total = ['q1_sales', 'q2_sales', 'q3_sales', 'q4_sales'].reduce((acc, q) => acc + Number(item[q] || 0), 0);
      return {
        label: item.product_name,
        values: [(total / maxVal) * 10],
        rawValues: [total],
        color: '#facc15',
        x: i * barSpacing * 2
      };
    });
  }, [data, chartType, maxVal]);

  return (
    <div className="w-full h-[500px] bg-white shadow rounded mt-4">
      <Canvas camera={{ position: [0, 25, 40], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[0, 10, 10]} />
        <OrbitControls enablePan enableZoom enableRotate />

        {bars.map((bar, barIdx) => (
          bar.values.map((val, idx) => (
            <group key={`${barIdx}-${idx}`}>
              <mesh
                position={[bar.x + idx * barSpacing, val / 2, 0]}
                onPointerOver={() => setHovered({ barIdx, idx })}
                onPointerOut={() => setHovered(null)}
              >
                <boxGeometry args={[barWidth, val, barWidth]} />
                <meshStandardMaterial color={bar.color} />
              </mesh>
              {hovered?.barIdx === barIdx && hovered?.idx === idx && (
                <Html position={[bar.x + idx * barSpacing, val + 0.5, 0]}>
                  <div className="text-xs text-white bg-black bg-opacity-70 px-2 py-1 rounded shadow">
                    {`${bar.label}: ${Math.round(bar.rawValues[idx])}`}
                  </div>
                </Html>
              )}
            </group>
          ))
        ))}
      </Canvas>
    </div>
  );
};

export default BarChart3D;

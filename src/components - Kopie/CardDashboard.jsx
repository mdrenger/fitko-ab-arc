import React from 'react';

export default function CardDashboard({title, version}) {
  const colorClass = version ? 'bg-itplr-color-blau-500': 'bg-gray-500';
  return (
    <div className="bg-white border border-gray-300 rounded-lg shadow-lg flex flex-col text-center">
      <div className={`text-white font-medium p-4 rounded-t-lg ${colorClass}`}>{title}</div>
      <div className="mb-0 text-gray-600 p-6 flex-grow font-bold text-lg">{version || 'n/a'}</div>
    </div>
  );
}

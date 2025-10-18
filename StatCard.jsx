import React from 'react';

const StatCard = ({ title, value, colorClass }) => (
  <div className={`p-4 rounded-lg shadow-lg text-white ${colorClass}`}>
    <p className="text-3xl font-bold">{value}</p>
    <h3 className="text-sm uppercase tracking-wider mt-1">{title}</h3>
  </div>
);

export default StatCard;
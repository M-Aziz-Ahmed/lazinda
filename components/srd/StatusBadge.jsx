import React from 'react';

const StatusBadge = ({ status }) => {
  const getBadgeColor = () => {
    switch (status) {
      case 'Done':
      case 'Approved':
        return 'bg-green-500';
      case 'Pending':
        return 'bg-yellow-500';
      case 'Missing Info':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <span className={`px-2 py-1 text-white rounded-full text-xs ${getBadgeColor()}`}>
      {status}
    </span>
  );
};

export default StatusBadge;

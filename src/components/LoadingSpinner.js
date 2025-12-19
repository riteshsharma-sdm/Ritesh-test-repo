import React from 'react';

const LoadingSpinner = ({ size = 'medium', message = 'Loading...' }) => {
  const getSizeClass = () => {
    switch (size) {
      case 'small':
        return 'spinner-sm';
      case 'large':
        return 'spinner-lg';
      default:
        return 'spinner-md';
    }
  };

  return (
    <div className="loading-spinner">
      <div className={`spinner ${getSizeClass()}`}></div>
      {message && <p className="loading-message">{message}</p>}
    </div>
  );
};

export default LoadingSpinner;

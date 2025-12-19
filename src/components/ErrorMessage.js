
const ErrorMessage = ({ error, onRetry, onDismiss }) => {
  if (!error) return null;

  const getErrorMessage = () => {
    if (typeof error === 'string') {
      return error;
    }
    
    if (error.message) {
      return error.message;
    }
    
    if (error.data?.message) {
      return error.data.message;
    }
    
    return 'An unexpected error occurred. Please try again.';
  };

  const getErrorType = () => {
    if (error.status === 0) {
      return 'Network Error';
    }
    
    if (error.status >= 400 && error.status < 500) {
      return 'Client Error';
    }
    
    if (error.status >= 500) {
      return 'Server Error';
    }
    
    return 'Error';
  };

  return (
    <div className="error-message">
      <div className="error-header">
        <h4>{getErrorType()}</h4>
        {onDismiss && (
          <button 
            className="error-close" 
            onClick={onDismiss}
            aria-label="Dismiss error"
          >
            ×
          </button>
        )}
      </div>
      
      <div className="error-content">
        <p className="error-text">Something went wrong! Please try again later.</p>
        {/* <p className="error-text">{getErrorMessage()}</p> */}
        
        {error.status && (
          <p className="error-details">
            Status Code: {error.status}
          </p>
        )}
        
        {error.data && Object.keys(error.data).length > 1 && (
          <details className="error-details">
            <summary>Additional Details</summary>
            <pre className="error-json">
              {JSON.stringify(error.data, null, 2)}
            </pre>
          </details>
        )}
      </div>
      
      {onRetry && (
        <div className="error-actions">
          <button className="btn btn-primary" onClick={onRetry}>
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default ErrorMessage;

import React, { useState } from 'react';

const UserForm = ({ onSubmit, isLoading }) => {
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});

  const sampleDescriptions = [
    {
      name: "Sample Switchboard",
      text: `MAIN DISTRIBUTION SWITCHBOARD   MARKED "SDP"

NEMA 1
277/480V
1600 AMP

SECTION 1
DISTRIBUTION  
7-JJA36250U31X
1-HJA36060U31X
2-HJA36150U31X
2-LJA36400U31X

SECTION 2
1- MAIN BREAKER MTZ2 1600 AMP LSIG, ERMS,`
    },
    {
      name: "Sample MDP",
      text: `MAIN DISTRIBUTION SWITCHBOARD   MARKED "MDP"

NEMA 1
277/480V
2000 AMP

SECTION 1
1- MAIN DISCONNECT SWITCH 2000A MP
1 - UTILITY CURRENT TRANSFORMER COMPARTMENT

SECTION 2
1- MAIN BREAKER MTZ2 2000 AMP LSIG, ERMS, KEY
1 - SPD
1 - GENERATOR TAP`
    }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!description.trim()) {
      newErrors.description = 'Description is required';
    } else if (description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setDescription(value);

    // Clear error when user starts typing
    if (errors.description) {
      setErrors(prev => ({
        ...prev,
        description: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit({ description });
    }
  };

  const handleReset = () => {
    setDescription('');
    setErrors({});
  };

  const handleSampleSelect = (sampleText) => {
    setDescription(sampleText);
    setErrors({});
  };

  return (
    <div className="user-form">
      <h2>Quote PDF Generator</h2>
      <p className="form-description">
        Enter the equipment description to generate a quote PDF. 
        You can use one of the sample descriptions below or paste your own.
      </p>
      
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="description" className="form-label">
            Equipment Description *
          </label>
          <textarea
            id="description"
            name="description"
            value={description}
            onChange={handleInputChange}
            className={`form-control ${errors.description ? 'is-invalid' : ''}`}
            placeholder="Enter equipment description..."
            rows="12"
            disabled={isLoading}
            style={{ fontFamily: 'monospace', fontSize: '14px' }}
          />
          {errors.description && <div className="invalid-feedback">{errors.description}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Sample Descriptions:</label>
          <div className="sample-descriptions">
            {sampleDescriptions.map((sample, index) => (
              <button
                key={index}
                type="button"
                className="btn btn-outline-secondary sample-btn"
                onClick={() => handleSampleSelect(sample.text)}
                disabled={isLoading}
              >
                Use {sample.name}
              </button>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Generating Quote PDF...
              </>
            ) : (
              'Generate Quote PDF'
            )}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReset}
            disabled={isLoading}
          >
            Clear Form
          </button>
        </div>
      </form>

      <div className="form-help">
        <h4>Help:</h4>
        <ul>
          <li>The description should contain detailed equipment specifications</li>
          <li>Include voltage, amperage, and component details</li>
          <li>Use proper formatting with line breaks for better readability</li>
          <li>The API will process this description to generate detailed quote data</li>
        </ul>
      </div>
    </div>
  );
};

export default UserForm;

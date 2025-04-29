import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ProjectForm from '../components/ProjectForm';
import config from '../config';
import './HomePage.css'; // <--- Import your new CSS!

const HomePage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${config.apiBaseUrl}/api/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to generate solution');
      }
      
      const solution = await response.json();
      
      // Navigate to the results page with the solution data
      navigate('/results', { state: { solution } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Generating your solution...</p>
        </div>
      ) : error ? (
        <div className="error-box">
          <p className="error-title">Error</p>
          <p>{error}</p>
          <button 
            onClick={() => setError(null)} 
            className="try-again-button"
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="main-content">
          <div className="heading-section">
            <h1 className="main-heading">
              Data Science Project Assistant
            </h1>
            <p className="subheading">
              Describe your project and get a tailored solution in seconds
            </p>
          </div>
          
          <ProjectForm onSubmit={handleSubmit} />
          
          <div className="how-it-works">
            <h2 className="how-it-works-title">
              How it works
            </h2>
            <ol className="how-it-works-list">
              <li>Describe your data science project goals</li>
              <li>Optionally specify analysis type and requirements</li>
              <li>Get recommended libraries, models, and ready-to-use code</li>
              <li>Customize the solution to fit your specific needs</li>
            </ol>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default HomePage;

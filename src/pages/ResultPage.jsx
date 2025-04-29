import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import SolutionDisplay from '../components/SolutionDisplay';
import config from '../config';

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [solution, setSolution] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get the solution from location state (passed via navigation)
  useEffect(() => {
    if (location.state && location.state.solution) {
      setSolution(location.state.solution);
    } else {
      // If no solution in state, redirect to home
      navigate('/');
    }
  }, [location, navigate]);

  const handleReset = () => {
    // Navigate back to home page
    navigate('/');
  };

  const handleCustomize = async (customizationType) => {
    if (!solution) return;
    
    setLoading(true);
    
    try {
      const response = await fetch(`${config.apiBaseUrl}/api/customize`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          solution_id: '123', // In a real app, would be a proper solution ID
          customization_type: customizationType
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to customize solution');
      }
      
      const data = await response.json();
      setSolution(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Updating your solution...</p>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
          <button 
            onClick={handleReset}
            className="mt-2 text-blue-600 underline"
          >
            Go back
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {solution ? (
        <SolutionDisplay 
          solution={solution} 
          onReset={handleReset} 
          onCustomize={handleCustomize} 
        />
      ) : (
        <div className="text-center py-10">
          <p>No solution found. Please go back and try again.</p>
          <button 
            onClick={handleReset}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
          >
            Go back
          </button>
        </div>
      )}
    </Layout>
  );
};

export default ResultPage;
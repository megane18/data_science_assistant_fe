import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import config from '../config';
import './ExamplesPage.css'; // <-- Import your CSS!

const ExamplesPage = () => {
  const [examples, setExamples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchExamples = async () => {
      try {
        const response = await fetch(`${config.apiBaseUrl}/api/examples`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch examples');
        }
        
        const data = await response.json();
        setExamples(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchExamples();
  }, []);

  const fallbackExamples = [
    {
      id: 'example-1',
      title: 'Customer Churn Prediction',
      description: 'Predict which customers are likely to cancel their subscription based on usage patterns and demographics.',
      analysisType: 'classification',
      difficulty: 'Intermediate'
    },
    {
      id: 'example-2',
      title: 'Product Recommendation System',
      description: 'Build a recommendation engine that suggests products based on purchase history and browsing behavior.',
      analysisType: 'recommendation',
      difficulty: 'Advanced'
    },
    {
      id: 'example-3',
      title: 'Sales Forecasting',
      description: 'Forecast monthly sales for the next year based on historical data and seasonal patterns.',
      analysisType: 'prediction',
      difficulty: 'Intermediate'
    },
    {
      id: 'example-4',
      title: 'Customer Segmentation',
      description: 'Group customers into segments based on their purchasing behavior and demographics.',
      analysisType: 'clustering',
      difficulty: 'Beginner'
    },
    {
      id: 'example-5',
      title: 'Exploratory Analysis of E-commerce Data',
      description: 'Analyze e-commerce transaction data to identify patterns, trends, and insights.',
      analysisType: 'exploratory',
      difficulty: 'Beginner'
    },
    {
      id: 'example-6',
      title: 'Housing Price Prediction',
      description: 'Predict housing prices based on features like location, size, age, and amenities.',
      analysisType: 'regression',
      difficulty: 'Beginner'
    }
  ];

  if (loading) {
    return (
      <Layout>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading examples...</p>
        </div>
      </Layout>
    );
  }

  const displayExamples = examples.length > 0 ? examples : fallbackExamples;

  return (
    <Layout>
      <div className="examples-container">
        <div className="examples-title-section">
          <h1 className="examples-title">Example Projects</h1>
          <p className="examples-subtitle">
            Browse these example projects to get started with our Data Science Assistant
          </p>
        </div>

        <div className="examples-grid">
          {displayExamples.map((example) => (
            <div key={example.id} className="example-card">
              <div className="example-card-content">
                <div className="example-card-header">
                  <h2 className="example-title">{example.title}</h2>
                  <span className={`difficulty-badge ${
                    example.difficulty === 'Beginner'
                      ? 'difficulty-beginner'
                      : example.difficulty === 'Intermediate'
                      ? 'difficulty-intermediate'
                      : 'difficulty-advanced'
                  }`}>
                    {example.difficulty}
                  </span>
                </div>
                <p className="example-description">{example.description}</p>
                <div className="example-footer">
                  <span className="analysis-type-tag">{example.analysisType}</span>
                  <Link to={`/?example=${example.id}`} className="use-example-link">
                    Use this example →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {error && (
          <div className="error-box">
            <p className="font-bold">Error loading examples</p>
            <p>{error}</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ExamplesPage;


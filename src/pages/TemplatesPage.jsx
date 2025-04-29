import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import './TemplatesPage.css'; // <-- Import your CSS!

const TemplatesPage = () => {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const templates = [
    {
      id: 'template-1',
      title: 'Time Series Forecasting',
      description: 'Template for predicting future values based on historical time series data.',
      analysisType: 'prediction',
      libraries: ['pandas', 'numpy', 'statsmodels', 'prophet', 'scikit-learn'],
      frameworks: ['statsmodels', 'Prophet', 'ARIMA', 'SARIMA']
    },
    {
      id: 'template-2',
      title: 'Classification Model',
      description: 'Template for classifying data into predefined categories.',
      analysisType: 'classification',
      libraries: ['pandas', 'numpy', 'scikit-learn', 'xgboost', 'matplotlib'],
      frameworks: ['RandomForest', 'XGBoost', 'Support Vector Machines', 'Logistic Regression']
    },
    {
      id: 'template-3',
      title: 'Clustering Analysis',
      description: 'Template for grouping similar data points together.',
      analysisType: 'clustering',
      libraries: ['pandas', 'numpy', 'scikit-learn', 'matplotlib', 'seaborn'],
      frameworks: ['K-Means', 'DBSCAN', 'Hierarchical Clustering', 'Gaussian Mixture']
    },
    {
      id: 'template-4',
      title: 'Regression Analysis',
      description: 'Template for predicting continuous values based on input features.',
      analysisType: 'regression',
      libraries: ['pandas', 'numpy', 'scikit-learn', 'statsmodels', 'matplotlib'],
      frameworks: ['Linear Regression', 'Random Forest', 'Gradient Boosting', 'Ridge/Lasso']
    },
    {
      id: 'template-5',
      title: 'Exploratory Data Analysis',
      description: 'Template for exploring and visualizing data to discover patterns and insights.',
      analysisType: 'exploratory',
      libraries: ['pandas', 'numpy', 'matplotlib', 'seaborn', 'plotly'],
      frameworks: ['Pandas Profiling', 'Distribution Analysis', 'Correlation Analysis']
    },
    {
      id: 'template-6',
      title: 'Natural Language Processing',
      description: 'Template for processing and analyzing text data.',
      analysisType: 'nlp',
      libraries: ['pandas', 'numpy', 'nltk', 'spacy', 'scikit-learn', 'transformers'],
      frameworks: ['NLTK', 'spaCy', 'Hugging Face Transformers', 'Word Embeddings']
    }
  ];

  const handleUseTemplate = (template) => {
    navigate('/', { 
      state: { 
        templateId: template.id,
        analysisType: template.analysisType 
      } 
    });
  };

  const handleViewDetails = (template) => {
    setSelectedTemplate(template);
  };

  const handleCloseDetails = () => {
    setSelectedTemplate(null);
  };

  return (
    <Layout>
      <div className="templates-container">
        <div className="templates-header">
          <h1 className="templates-title">Pre-built Templates</h1>
          <p className="templates-subtitle">
            Choose from our collection of ready-to-use data science templates
          </p>
        </div>

        <div className="templates-grid">
          {templates.map((template) => (
            <div key={template.id} className="template-card">
              <div className="template-card-content">
                <h2 className="template-title">{template.title}</h2>
                <p className="template-description">{template.description}</p>
                <div className="badges-section">
                  <span className="badge badge-analysis">{template.analysisType}</span>
                  {template.libraries.slice(0, 3).map((lib, index) => (
                    <span key={index} className="badge badge-library">{lib}</span>
                  ))}
                  {template.libraries.length > 3 && (
                    <span className="badge badge-library">
                      +{template.libraries.length - 3} more
                    </span>
                  )}
                </div>
                <div className="template-footer">
                  <button onClick={() => handleViewDetails(template)} className="view-details-button">
                    View Details
                  </button>
                  <button onClick={() => handleUseTemplate(template)} className="use-template-button">
                    Use Template
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedTemplate && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-body">
                <div className="modal-header">
                  <h2 className="modal-title">{selectedTemplate.title}</h2>
                  <button onClick={handleCloseDetails} className="modal-close-button">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="modal-section-content">{selectedTemplate.description}</div>

                <div className="modal-section-content">
                  <h3 className="modal-section-title">Analysis Type</h3>
                  <span className="modal-badge">{selectedTemplate.analysisType}</span>
                </div>

                <div className="modal-section-content">
                  <h3 className="modal-section-title">Libraries</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedTemplate.libraries.map((lib, index) => (
                      <span key={index} className="badge badge-library">{lib}</span>
                    ))}
                  </div>
                </div>

                <div className="modal-section-content">
                  <h3 className="modal-section-title">Frameworks & Techniques</h3>
                  <ul className="modal-framework-list">
                    {selectedTemplate.frameworks.map((framework, index) => (
                      <li key={index}>{framework}</li>
                    ))}
                  </ul>
                </div>

                <div className="modal-section-content">
                  <h3 className="modal-section-title">Implementation Steps</h3>
                  <ol className="modal-steps-list">
                    <li>Data loading and preprocessing</li>
                    <li>Exploratory data analysis</li>
                    <li>Feature engineering</li>
                    <li>Model selection and training</li>
                    <li>Model evaluation and interpretation</li>
                    <li>Results visualization</li>
                  </ol>
                </div>

                <button
                  onClick={() => {
                    handleUseTemplate(selectedTemplate);
                    handleCloseDetails();
                  }}
                  className="modal-use-template-button"
                >
                  Use This Template
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default TemplatesPage;

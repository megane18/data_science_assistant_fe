import React, { useState } from 'react';
import config from '../config';
import './ProjectForm.css'; // Import the CSS file

const ProjectForm = ({ onSubmit }) => {
  const [projectDescription, setProjectDescription] = useState('');
  const [analysisType, setAnalysisType] = useState(config.analysisTypes.AUTO);
  const [dataSize, setDataSize] = useState(config.dataSizes.MEDIUM);
  const [exportFormat, setExportFormat] = useState(config.exportFormats.FOLDER);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e) => {
    //don't reload, give us control on how to maually control
    //  what happens after we submit the form
    e.preventDefault();
    
    onSubmit({
      project_description: projectDescription,
      analysis_type: analysisType,
      data_size: dataSize,
      export_format: exportFormat
    });
  };

  return (
    <div className="project-form-container">
      <h2 className="project-form-title">Describe Your Project</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="projectDescription" className="form-label">
            What do you want to achieve?
          </label>
          <textarea 
            id="projectDescription"
            className="form-textarea"
            placeholder="E.g., I want to predict customer churn based on transaction history, or I want to group customers by their purchasing behavior..."
            rows="4"
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
            required
          ></textarea>
        </div>
        
        <div className="form-group">
          <label htmlFor="analysisType" className="form-label">
            Analysis Type (Optional)
          </label>
          <select 
            id="analysisType"
            className="form-select"
            value={analysisType}
            onChange={(e) => setAnalysisType(e.target.value)}
          >
            <option value={config.analysisTypes.AUTO}>Auto-detect from description</option>
            <option value={config.analysisTypes.EXPLORATORY}>Exploratory Data Analysis</option>
            <option value={config.analysisTypes.PREDICTION}>Prediction/Forecasting</option>
            <option value={config.analysisTypes.CLASSIFICATION}>Classification</option>
            <option value={config.analysisTypes.CLUSTERING}>Clustering/Segmentation</option>
            <option value={config.analysisTypes.REGRESSION}>Regression Analysis</option>
          </select>
        </div>
        
        <div className="form-group">
          <button 
            type="button" 
            className="advanced-toggle"
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            {showAdvanced ? '- Hide Advanced Options' : '+ Show Advanced Options'}
          </button>
          
          {showAdvanced && (
            <div className="advanced-section">
              <div className="option-group">
                <label className="form-label">Expected Data Size</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="dataSize"
                      value={config.dataSizes.SMALL}
                      checked={dataSize === config.dataSizes.SMALL}
                      onChange={() => setDataSize(config.dataSizes.SMALL)}
                      className="radio-input"
                    />
                    Small (&lt;100MB)
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="dataSize"
                      value={config.dataSizes.MEDIUM}
                      checked={dataSize === config.dataSizes.MEDIUM}
                      onChange={() => setDataSize(config.dataSizes.MEDIUM)}
                      className="radio-input"
                    />
                    Medium (100MB-1GB)
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="dataSize"
                      value={config.dataSizes.LARGE}
                      checked={dataSize === config.dataSizes.LARGE}
                      onChange={() => setDataSize(config.dataSizes.LARGE)}
                      className="radio-input"
                    />
                    Large (&gt;1GB)
                  </label>
                </div>
              </div>
              
              <div className="option-group">
                <label className="form-label">Export Format</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="exportFormat"
                      value={config.exportFormats.FOLDER}
                      checked={exportFormat === config.exportFormats.FOLDER}
                      onChange={() => setExportFormat(config.exportFormats.FOLDER)}
                      className="radio-input"
                    />
                    Project Folder
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="exportFormat"
                      value={config.exportFormats.COLAB}
                      checked={exportFormat === config.exportFormats.COLAB}
                      onChange={() => setExportFormat(config.exportFormats.COLAB)}
                      className="radio-input"
                    />
                    Google Colab
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <button 
          type="submit" 
          className="submit-button"
        >
          Generate Solution
        </button>
      </form>
    </div>
  );
};

export default ProjectForm;
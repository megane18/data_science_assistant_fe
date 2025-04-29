import React from 'react';
import './SolutionDisplay.css'; // <-- Don't forget this!

const SolutionDisplay = ({ solution, onReset, onCustomize }) => {
  if (!solution) return null;

  return (
    <div className="solution-container">
      <div className="solution-header">
        <h2 className="solution-title">Your Data Science Solution</h2>
        <button onClick={onReset} className="start-over-button">
          Start Over
        </button>
      </div>

      <div className="space-y-6">
        <div className="section-box section">
          <h3 className="section-title">Analysis Type</h3>
          <p>{solution.analysis_type || 'Auto-detected'}</p>

          <h3 className="section-title" style={{ marginTop: "1rem" }}>Recommended Libraries</h3>
          <div className="libraries-list">
            {solution.libraries.map((lib, index) => (
              <span key={index} className="library-item">
                {lib.name}
              </span>
            ))}
          </div>
        </div>

        <div className="section">
          <h3 className="section-title">Recommended Models/Approaches</h3>
          <ul className="model-list">
            {solution.models.map((model, index) => (
              <li key={index}>{model.name}</li>
            ))}
          </ul>
        </div>

        <div className="section">
          <h3 className="section-title">Implementation Steps</h3>
          <ol className="step-list">
            {solution.steps.map((step, index) => (
              <li key={index}>{step.description}</li>
            ))}
          </ol>
        </div>

        <div className="section">
          <h3 className="section-title">Sample Code</h3>
          <div className="code-block">
            <pre>{solution.code}</pre>
          </div>
        </div>

        <div className="interpretation-box section">
          <h3 className="section-title">Interpretation Guidelines</h3>
          <p>{solution.interpretation}</p>
        </div>

        <div className="section">
          <h3 className="section-title">Available Export Options</h3>
          <div className="export-options">
            {solution.export_options.map((option, index) => (
              <button key={index} className="export-button">
                Download as {option.name}
              </button>
            ))}
          </div>
        </div>

        <div className="divider">
          <h3 className="section-title">Customize Your Solution</h3>
          <div className="customize-options">
            <button onClick={() => onCustomize('add-visualization')} className="customize-button">
              Add Advanced Visualizations
            </button>
            <button onClick={() => onCustomize('add-deployment')} className="customize-button bg-purple">
              Add Deployment Options
            </button>
            <button onClick={() => onCustomize('simplify')} className="customize-button bg-gray">
              Simplify Solution
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionDisplay;

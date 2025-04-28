const config = {
    // API base URL - default to localhost for development
    apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
    
    // Application name
    appName: import.meta.env.VITE_APP_NAME,
    
    // Export options
    exportFormats: {
      FOLDER: 'folder',
      COLAB: 'colab'
    },
    
    // Analysis types
    analysisTypes: {
      AUTO: '',
      EXPLORATORY: 'exploratory',
      PREDICTION: 'prediction',
      CLASSIFICATION: 'classification',
      CLUSTERING: 'clustering',
      REGRESSION: 'regression'
    },
    
    // Data sizes
    dataSizes: {
      SMALL: 'small',
      MEDIUM: 'medium',
      LARGE: 'large'
    }
  };
  
  export default config;
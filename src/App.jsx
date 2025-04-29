import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ResultPage from './pages/ResultPage';
import ExamplesPage from './pages/ExamplesPage';
import AboutPage from './pages/AboutPage';
import Layout from './components/Layout';
import TemplatesPage from './pages/TemplatesPage';
import SolutionDisplay from './components/SolutionDisplay';

const NotFoundPage = () => (
  <Layout>
    <div className="flex items-center justify-center py-20">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-300">404</h1>
        <h2 className="text-3xl font-bold text-gray-800 mt-2 mb-6">Page Not Found</h2>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a 
          href="/" 
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Go Back Home
        </a>
      </div>
    </div>
  </Layout>
);

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* <Route path='display' element={<SolutionDisplay />} /> */}
        <Route path="/results" element={<ResultPage />} />
        <Route path="/examples" element={<ExamplesPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
};

export default App;
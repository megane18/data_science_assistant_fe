import React from 'react';
import Layout from '../components/Layout';
import { Link } from 'react-router-dom';
import './AboutPage.css'; // <--- Import your CSS!

const AboutPage = () => {
  return (
    <Layout>
      <div className="about-container">
        <div className="about-card">
          <div className="about-content">
            <h1 className="about-title">
              About Data Science Assistant
            </h1>
            
            <div>
              <p className="about-text">
                Data Science Assistant helps data scientists, analysts, and domain experts 
                quickly transform ideas into working data science solutions.
              </p>
              
              <h2 className="about-section-title">Our Mission</h2>
              <p className="about-text">
                Our mission is to bridge the gap between domain knowledge and technical implementation,
                making data science more accessible to everyone. We believe that the hardest part of 
                data science isn't the coding—it's knowing which approach to take.
              </p>
              
              <h2 className="about-section-title">How It Works</h2>
              <p className="about-text">
                By analyzing your project description, our platform automatically determines the 
                most appropriate data science approach—whether that's classification, regression, 
                clustering, prediction, or exploratory analysis. We then generate ready-to-use 
                code with all the necessary libraries, preprocessing steps, model training, and 
                evaluation metrics.
              </p>
              
              <h2 className="about-section-title">Key Features</h2>
              <ul className="about-list">
                <li>
                  <strong>Intelligent Analysis Detection:</strong> Automatically identifies the 
                  most appropriate analytical approach based on your project description.
                </li>
                <li>
                  <strong>Complete Code Generation:</strong> Provides fully functional code with 
                  proper data handling, model training, and evaluation.
                </li>
                <li>
                  <strong>Customizable Solutions:</strong> Easily modify the generated solutions 
                  to fit your specific requirements.
                </li>
                <li>
                  <strong>Multiple Export Options:</strong> Download as Python scripts, Jupyter 
                  notebooks, or open directly in Google Colab.
                </li>
              </ul>
              
              <h2 className="about-section-title">Who It's For</h2>
              <ul className="about-list">
                <li>
                  <strong>Data Scientists:</strong> Save time on boilerplate code and standardize your 
                  approach across projects.
                </li>
                <li>
                  <strong>Analysts:</strong> Turn your domain expertise into working code without 
                  deep technical knowledge.
                </li>
                <li>
                  <strong>Students:</strong> Learn best practices and proper implementation of data science 
                  techniques.
                </li>
                <li>
                  <strong>Researchers:</strong> Focus on insights rather than coding details.
                </li>
              </ul>
              
              <div className="get-started-box">
                <h2 className="get-started-title">Get Started</h2>
                <p className="get-started-text">
                  Ready to transform your data science ideas into working code? 
                  Try our platform today and see how it can accelerate your workflow.
                </p>
                <Link to="/" className="get-started-button">
                  Create Your First Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;

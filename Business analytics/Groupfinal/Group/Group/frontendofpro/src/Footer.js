import React from 'react';

const Footer = () => {
  return (
    <footer className="footer animate-fade-in-up">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h5 className="gradient-text">🚀 Business Analytics Pro</h5>
            <p>
              Empowering businesses with comprehensive management and analytics solutions. 
              Streamline operations, track performance, and make data-driven decisions with our cutting-edge platform.
            </p>
          </div>
          
          <div className="footer-section">
            <h5>✨ Features</h5>
            <ul className="list-unstyled">
              <li className="mb-2">📊 Real-time Analytics</li>
              <li className="mb-2">📦 Inventory Management</li>
              <li className="mb-2">👥 Employee Management</li>
              <li className="mb-2">💰 Financial Tracking</li>
              <li className="mb-2">📈 Performance Dashboards</li>
              <li className="mb-2">🎯 Smart Recommendations</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h5>🔗 Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="/dashboard" className="text-decoration-none text-light hover-scale">📊 Dashboard</a></li>
              <li className="mb-2"><a href="/product" className="text-decoration-none text-light hover-scale">📦 Products</a></li>
              <li className="mb-2"><a href="/employee" className="text-decoration-none text-light hover-scale">👥 Employees</a></li>
              <li className="mb-2"><a href="/sells" className="text-decoration-none text-light hover-scale">💰 Sales</a></li>
              <li className="mb-2"><a href="/expenses" className="text-decoration-none text-light hover-scale">💸 Expenses</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h5>📞 Contact</h5>
            <p>
              Ready to transform your business?<br />
              Get started today with our powerful analytics platform.
            </p>
            <div className="d-flex gap-2 flex-wrap">
              <button className="btn btn-primary btn-sm hover-scale">🚀 Get Started</button>
              <button className="btn btn-outline-primary btn-sm hover-scale">📚 Learn More</button>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="mb-0">
                © {new Date().getFullYear()} Business Analytics Pro. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <p className="mb-0">
                Built with ❤️ for modern businesses | Powered by React & Django
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


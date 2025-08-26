import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const HomePage = () => {
  return (
    <div>
      {/* Enhanced Hero Section with animations */}
      <section className="hero d-flex align-items-center justify-content-center text-center">
        <div className="position-absolute floating-bubble bub-1" />
        <div className="position-absolute floating-bubble bub-2" />
        <div className="position-absolute floating-bubble bub-3" />
        <div className="container position-relative">
          <div className="animate-fade-in-up">
            <h1 className="display-4 fw-bold mb-4 text-shadow">
              Smarter Business Management & Analytics
            </h1>
            <p className="lead mx-auto mb-5" style={{maxWidth: 820, fontSize: '1.3rem', opacity: 0.95}}>
              All-in-one platform to manage operations, track sales, control inventory,
              handle HR & finance, and visualize KPIs with beautiful, fast dashboards.
            </p>
            <div className="d-flex gap-4 justify-content-center flex-wrap">
              <a href="/signup" className="btn cta-primary btn-lg px-5 py-3 animate-pulse">
                🚀 Get Started
              </a>
              <a href="/dashboard" className="btn cta-outline btn-lg px-5 py-3">
                📊 View Dashboard
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Feature Highlights */}
      <section className="section-padding bg-pattern">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title animate-fade-in-up">Everything you need to run your business</h2>
            <p className="section-subtitle animate-fade-in-up">Fast, reliable and designed for clarity.</p>
          </div>
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="card h-100 hover-lift animate-fade-in-left" style={{animationDelay: '0.2s'}}>
                <div className="card-body text-center p-4">
                  <div className="feature-icon mb-4">📊</div>
                  <h5 className="card-title text-gradient mb-3">Analytics & KPIs</h5>
                  <p className="card-text text-secondary">
                    Understand trends and performance with real-time KPIs, interactive charts and smart recommendations.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="card h-100 hover-lift animate-fade-in-up" style={{animationDelay: '0.4s'}}>
                <div className="card-body text-center p-4">
                  <div className="feature-icon mb-4">📦</div>
                  <h5 className="card-title text-gradient mb-3">Inventory & Sales</h5>
                  <p className="card-text text-secondary">
                    Manage products, track stock with low-stock alerts, and stay on top of sales with clean, simple workflows.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="card h-100 hover-lift animate-fade-in-right" style={{animationDelay: '0.6s'}}>
                <div className="card-body text-center p-4">
                  <div className="feature-icon mb-4">👥</div>
                  <h5 className="card-title text-gradient mb-3">People & Finance</h5>
                  <p className="card-text text-secondary">
                    Centralize employees, expenses and financial insights for clear decisions and smooth operations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="section-padding text-center" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white'}}>
        <div className="container">
          <div className="animate-fade-in-scale">
            <h2 className="mb-3 text-shadow" style={{fontSize: '2.5rem', fontWeight: '800'}}>Ready to boost your operations?</h2>
            <p className="mb-4" style={{fontSize: '1.2rem', opacity: 0.95}}>Start now and see your business with more clarity than ever.</p>
            <a href="/signup" className="btn btn-light btn-lg px-5 py-3 animate-bounce">
              🎯 Create your account
            </a>
          </div>
        </div>
      </section>


    </div>
  );
};

export default HomePage;

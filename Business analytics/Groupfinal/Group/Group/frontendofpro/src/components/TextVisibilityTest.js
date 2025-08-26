import React from 'react';

const TextVisibilityTest = () => {
  return (
    <div className="container mt-5">
      <div className="card">
        <div className="card-header">
          <h2>Text Visibility Test - All Elements Should Be Clearly Visible</h2>
        </div>
        <div className="card-body">
          <h1>Heading 1 - Primary Text Color</h1>
          <h2>Heading 2 - Primary Text Color</h2>
          <h3>Heading 3 - Primary Text Color</h3>
          <h4>Heading 4 - Primary Text Color</h4>
          <h5>Heading 5 - Primary Text Color</h5>
          <h6>Heading 6 - Primary Text Color</h6>
          
          <p className="lead">This is a lead paragraph with secondary text color and larger font size.</p>
          
          <p>This is a regular paragraph with secondary text color. It should be clearly readable with proper contrast.</p>
          
          <div className="mb-3">
            <strong>Bold text</strong> and <em>italic text</em> should be clearly visible.
          </div>
          
          <div className="mb-3">
            <span className="text-primary">Primary colored text</span> | 
            <span className="text-secondary"> Secondary colored text</span> | 
            <span className="text-muted"> Muted colored text</span>
          </div>
          
          <div className="mb-3">
            <small>Small text should be visible with muted color</small>
          </div>
          
          <div className="mb-3">
            <a href="#" className="text-gradient">Gradient text link</a> | 
            <a href="#" className="text-primary">Primary colored link</a>
          </div>
          
          <div className="mb-3">
            <span className="badge badge-success">Success Badge</span>
            <span className="badge badge-warning">Warning Badge</span>
            <span className="badge badge-danger">Danger Badge</span>
            <span className="badge badge-info">Info Badge</span>
          </div>
          
          <div className="alert alert-success">
            <strong>Success Alert:</strong> This alert should have white text on gradient background.
          </div>
          
          <div className="alert alert-danger">
            <strong>Danger Alert:</strong> This alert should have white text on gradient background.
          </div>
          
          <div className="alert alert-warning">
            <strong>Warning Alert:</strong> This alert should have white text on gradient background.
          </div>
          
          <div className="alert alert-info">
            <strong>Info Alert:</strong> This alert should have dark text on light gradient background.
          </div>
          
          <div className="form-group mb-3">
            <label className="form-label">Form Label - Should be dark and bold</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Form input placeholder - should be visible"
            />
            <small className="form-text">Form help text should be visible in muted color</small>
          </div>
          
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Table Header</th>
                  <th>Should be white on gradient</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Table cell text</td>
                  <td>Should be dark and clearly visible</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="kpi-card">
            <h5 className="card-title">KPI Card Title</h5>
            <div className="display-6">$1,234.56</div>
            <p>KPI card description text</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextVisibilityTest;


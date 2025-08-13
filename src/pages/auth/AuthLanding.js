import React from 'react';
import { Link } from 'react-router-dom';

function AuthLanding() {
  return (
    <div className="auth-landing">
      <div className="auth-options">
        <h1>Welcome to EventMarket</h1>
        <div className="auth-buttons">
          <Link to="/user/login" className="btn btn-primary">
            User Login
          </Link>
          <Link to="/admin/login" className="btn btn-secondary">
            Admin Login
          </Link>
        </div>
        <p className="auth-register">
          New user? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

export default AuthLanding; 
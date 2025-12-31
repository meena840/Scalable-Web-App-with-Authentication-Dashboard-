import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="card p-6 text-center space-y-3">
        <h1 className="text-3xl font-bold text-slate-900">404</h1>
        <p className="text-slate-600">We couldn't find that page.</p>
        <Link className="btn-primary inline-flex" to="/dashboard">
          Go to dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;

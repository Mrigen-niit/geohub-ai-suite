import React from 'react';

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
      <h1 className="text-6xl font-extrabold text-brand-cyan mb-4">404</h1>
      <h2 className="text-3xl font-bold mb-2">Page Not Found</h2>
      <p className="text-brand-light mb-8 max-w-md">
        Oops! The page you are looking for does not exist. It might have been moved or deleted.
      </p>
      <a 
        href="/#/" 
        className="inline-block px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg bg-brand-cyan text-brand-primary hover:bg-opacity-90"
      >
        Go Back to Home
      </a>
    </div>
  );
};

export default NotFoundPage;
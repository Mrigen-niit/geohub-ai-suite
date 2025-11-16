
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-secondary border-t border-brand-accent mt-16">
      <div className="container mx-auto px-6 py-8 text-center text-brand-light">
        <p>&copy; {new Date().getFullYear()} GeoHub AI Suite. All rights reserved.</p>
        <p className="text-sm mt-2">Pioneering Geospatial Intelligence for a Smarter World.</p>
      </div>
    </footer>
  );
};

export default Footer;

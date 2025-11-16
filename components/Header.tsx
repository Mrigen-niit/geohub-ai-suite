import React, { useState } from 'react';
import { LayersIcon, MenuIcon, XIcon } from './IconComponents';
import { PAGES_DATA } from '../constants';
import IconWrapper from './IconWrapper';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const productPages = PAGES_DATA.filter(p => !p.isHub);

  return (
    <header className="bg-brand-secondary/70 backdrop-blur-lg sticky top-0 z-50 shadow-lg">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="/#/" className="flex items-center gap-2 text-xl font-bold text-brand-cyan hover:opacity-80 transition-opacity">
            <IconWrapper tooltip="GeoHub AI Suite Home">
              <LayersIcon className="w-6 h-6" />
            </IconWrapper>
            <span>GeoHub AI Suite</span>
          </a>
          <div className="hidden md:flex items-center space-x-8">
            <div className="relative group">
              <button className="text-brand-text hover:text-brand-cyan transition-colors">Products</button>
              <div className="absolute left-0 mt-2 w-64 bg-brand-secondary rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <div className="py-2">
                  {productPages.map(page => (
                    <a key={page.id} href={`/#/product/${page.slug}`} className="block px-4 py-2 text-sm text-brand-light hover:bg-brand-accent hover:text-brand-text">
                      {page.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-brand-text focus:outline-none">
              <IconWrapper tooltip={isMenuOpen ? "Close Menu" : "Open Menu"}>
                {isMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </IconWrapper>
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden mt-4 animate-fade-in-up">
            <div className="flex flex-col space-y-2">
              <h3 className="px-4 py-2 font-bold text-brand-light">Products</h3>
              {productPages.map(page => (
                <a key={page.id} href={`/#/product/${page.slug}`} onClick={() => setIsMenuOpen(false)} className="block px-4 py-2 text-brand-light hover:bg-brand-accent hover:text-brand-text rounded-md">
                  {page.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;

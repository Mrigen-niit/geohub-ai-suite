import React from 'react';
import { PAGES_DATA } from '../constants';
import Button from '../components/Button';
import CompetitiveEdgeDisplay from '../components/CompetitiveEdge';
import Accordion from '../components/Accordion';
import IconWrapper from '../components/IconWrapper';

const hubData = PAGES_DATA.find(p => p.isHub);

if (!hubData) {
  throw new Error("Hub page data not found");
}

const HubPage: React.FC = () => {
  return (
    <div className="animate-fade-in-up">
      {/* Hero Section */}
      <section className={`relative text-white min-h-[80vh] flex items-center justify-center text-center ${hubData.hero.backgroundClass}`}>
        <div className="absolute inset-0 bg-brand-primary opacity-80"></div>
        <div className="relative container mx-auto px-6 py-24">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-slide-in-left">{hubData.hero.title}</h1>
          <p className="text-lg md:text-xl text-brand-light max-w-3xl mx-auto mb-8 animate-slide-in-left" style={{animationDelay: '200ms'}}>{hubData.hero.subtitle}</p>
          <div className="flex flex-wrap justify-center items-center gap-6 mb-10 animate-slide-in-left" style={{animationDelay: '400ms'}}>
            {hubData.hero.stats.map((stat, index) => (
              <div key={index} className="flex items-center gap-2 bg-brand-secondary/50 px-4 py-2 rounded-full">
                <IconWrapper tooltip={stat.text}>
                  <span className="text-brand-cyan">{stat.icon}</span>
                </IconWrapper>
                <span>{stat.text}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-4 animate-slide-in-left" style={{animationDelay: '600ms'}}>
            {hubData.hero.ctas.map((cta, index) => (
              <Button key={index} cta={cta} />
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid Section */}
       {hubData.productGrid && (
        <section className="bg-brand-secondary py-20">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold mb-12">{hubData.productGrid.title}</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {hubData.productGrid.products.map((product, index) => (
                        <a href={`/#/product/${product.slug}`} key={index} className="bg-brand-primary p-8 rounded-lg shadow-lg text-left hover:bg-brand-accent transition-colors transform hover:-translate-y-2 duration-300">
                           <h3 className="text-2xl font-bold text-brand-cyan mb-2">{product.name}</h3>
                           <p className="text-brand-light">{product.description}</p>
                        </a>
                    ))}
                </div>
            </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">{hubData.features.title}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {hubData.features.grid.map((feature, index) => (
              <div key={index} className="bg-brand-secondary p-8 rounded-lg shadow-lg text-left">
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-brand-light mb-4">{feature.description}</p>
                {feature.visual}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Edge Section */}
      <section className="bg-brand-secondary">
        <CompetitiveEdgeDisplay edge={hubData.competitiveEdge} />
      </section>

      {/* Use Cases Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">{hubData.useCases.title}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {hubData.useCases.items.map((item, index) => (
              <div key={index} className="bg-brand-secondary p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold text-brand-cyan mb-2">{item.title}</h3>
                <p className="text-brand-light">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Specs Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-4xl font-bold mb-12 text-center">{hubData.techSpecs.title}</h2>
          <Accordion items={hubData.techSpecs.items} />
        </div>
      </section>

       {/* CTA Footer */}
      <section className="py-20 bg-brand-accent/30">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{hubData.ctaFooter.text}</h2>
            <a href={hubData.ctaFooter.link} className="inline-block px-10 py-4 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg bg-brand-cyan text-brand-primary hover:bg-opacity-90">
                {hubData.ctaFooter.linkText}
            </a>
        </div>
      </section>
    </div>
  );
};

export default HubPage;

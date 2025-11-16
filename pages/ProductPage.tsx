import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PAGES_DATA } from '../constants';
import Button from '../components/Button';
import CompetitiveEdgeDisplay from '../components/CompetitiveEdge';
import Accordion from '../components/Accordion';
import IconWrapper from '../components/IconWrapper';

const ProductPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const productData = PAGES_DATA.find(p => p.slug === slug);

  if (!productData) {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className="animate-fade-in-up">
      {/* Hero Section */}
      <section className={`relative text-white min-h-[70vh] flex items-center justify-center text-center ${productData.hero.backgroundClass}`}>
        <div className="absolute inset-0 bg-brand-primary opacity-80"></div>
        <div className="relative container mx-auto px-6 py-24">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 animate-slide-in-left">{productData.hero.title}</h1>
          <p className="text-lg md:text-xl text-brand-light max-w-3xl mx-auto mb-8 animate-slide-in-left" style={{ animationDelay: '200ms' }}>{productData.hero.subtitle}</p>
          <div className="flex flex-wrap justify-center items-center gap-6 mb-10 animate-slide-in-left" style={{ animationDelay: '400ms' }}>
            {productData.hero.stats.map((stat, index) => (
              <div key={index} className="flex items-center gap-2 bg-brand-secondary/50 px-4 py-2 rounded-full">
                <IconWrapper tooltip={stat.text}>
                  <span className="text-brand-cyan">{stat.icon}</span>
                </IconWrapper>
                <span>{stat.text}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-4 animate-slide-in-left" style={{ animationDelay: '600ms' }}>
            {productData.hero.ctas.map((cta, index) => (
              <Button key={index} cta={cta} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-brand-secondary py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">{productData.features.title}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productData.features.grid.map((feature, index) => (
              <div key={index} className="bg-brand-primary p-8 rounded-lg shadow-lg text-left flex flex-col">
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-brand-light flex-grow">{feature.description}</p>
                {feature.visual && <div className="mt-4">{feature.visual}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Edge Section */}
      <section>
        <CompetitiveEdgeDisplay edge={productData.competitiveEdge} />
      </section>

      {/* Use Cases Section */}
      <section className="bg-brand-secondary py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">{productData.useCases.title}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productData.useCases.items.map((item, index) => (
              <div key={index} className="bg-brand-primary p-6 rounded-lg shadow-lg">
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
          <h2 className="text-4xl font-bold mb-12 text-center">{productData.techSpecs.title}</h2>
          <Accordion items={productData.techSpecs.items} />
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 bg-brand-accent/30">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{productData.ctaFooter.text}</h2>
            <a href={productData.ctaFooter.link} className="inline-block px-10 py-4 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg bg-brand-cyan text-brand-primary hover:bg-opacity-90">
                {productData.ctaFooter.linkText}
            </a>
        </div>
      </section>
    </div>
  );
};

export default ProductPage;

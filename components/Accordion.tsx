import React, { useState } from 'react';
import type { TechSpec } from '../types';
import { ChevronDownIcon } from './IconComponents';
import IconWrapper from './IconWrapper';

interface AccordionProps {
  items: TechSpec[];
}

const AccordionItem: React.FC<{ item: TechSpec }> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-brand-accent">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-5 px-6 text-left text-lg font-semibold hover:bg-brand-secondary/50 transition-colors"
      >
        <span>{item.title}</span>
        <IconWrapper tooltip={isOpen ? 'Collapse' : 'Expand'}>
          <ChevronDownIcon className={`w-6 h-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </IconWrapper>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-40' : 'max-h-0'}`}
      >
        <div className="p-6 bg-brand-secondary/30 text-brand-light">
          {item.content}
        </div>
      </div>
    </div>
  );
};

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  return (
    <div className="rounded-lg border border-brand-accent overflow-hidden shadow-lg">
      {items.map((item, index) => (
        <AccordionItem key={index} item={item} />
      ))}
    </div>
  );
};

export default Accordion;

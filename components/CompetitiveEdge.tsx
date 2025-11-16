import React from 'react';
import type { CompetitiveEdge } from '../types';
import { CheckCircleIcon, XCircleIcon, ArrowRightIcon, GaugeIcon } from './IconComponents';
import IconWrapper from './IconWrapper';

const CompetitiveEdgeDisplay: React.FC<{ edge: CompetitiveEdge }> = ({ edge }) => {
  const renderContent = () => {
    switch (edge.type) {
      case 'table':
        return (
          <div className="overflow-x-auto bg-brand-secondary rounded-lg shadow-lg">
            <table className="w-full text-left">
              <thead className="bg-brand-accent/50">
                <tr>
                  <th className="p-4">Feature</th>
                  <th className="p-4">GeoHub AI</th>
                  <th className="p-4">BlackSky</th>
                </tr>
              </thead>
              <tbody>
                {edge.data.map((row: any, index: number) => (
                  <tr key={index} className="border-t border-brand-accent">
                    <td className="p-4 font-semibold">{row.feature}</td>
                    <td className={`p-4 ${row.win ? 'text-brand-cyan font-bold' : ''}`}>{row.us}</td>
                    <td className="p-4 text-brand-light">{row.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'timeline':
        return (
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            {edge.data.map((item: any, index: number) => (
              <React.Fragment key={item.step}>
                <div className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
                  <div className="w-24 h-24 mx-auto bg-brand-cyan rounded-full flex items-center justify-center text-brand-primary text-3xl font-bold mb-4 shadow-lg">{item.step}</div>
                  <h3 className="font-bold text-xl mb-1">{item.title}</h3>
                  <p className="text-brand-light">{item.description}</p>
                </div>
                {index < edge.data.length - 1 && 
                  <IconWrapper tooltip="Next Step">
                    <ArrowRightIcon className="w-12 h-12 text-brand-accent hidden md:block" />
                  </IconWrapper>
                }
              </React.Fragment>
            ))}
          </div>
        );
      case 'barchart':
        const maxVal = Math.max(...edge.data.datasets[0].values);
        return (
            <div className="bg-brand-secondary p-6 rounded-lg shadow-lg">
                <p className="text-center font-bold text-lg mb-4">{edge.data.datasets[0].label}</p>
                <div className="flex justify-around items-end h-64 gap-8">
                    {edge.data.labels.map((label: string, index: number) => (
                        <div key={label} className="flex flex-col items-center flex-1">
                            <div className="w-full bg-brand-accent rounded-t-lg flex items-end" style={{ height: `${(edge.data.datasets[0].values[index] / maxVal) * 100}%` }}>
                                <div className={`w-full h-full rounded-t-lg ${index === 1 ? 'bg-brand-cyan' : 'bg-brand-light'}`}></div>
                            </div>
                            <span className="mt-2 font-semibold">{label}</span>
                             <span className="text-sm text-brand-cyan font-bold">${edge.data.datasets[0].values[index].toFixed(2)}</span>
                        </div>
                    ))}
                </div>
            </div>
        );
      case 'pros_cons':
        return (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-brand-secondary p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-brand-cyan">{edge.data.us.title}</h3>
              <ul>
                {edge.data.us.pros.map((pro: string, i: number) => 
                  <li key={i} className="flex items-start gap-2 mb-2">
                    <IconWrapper tooltip="Advantage">
                      <CheckCircleIcon className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    </IconWrapper>
                    <span>{pro}</span>
                  </li>)}
              </ul>
            </div>
            <div className="bg-brand-secondary p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-brand-orange">{edge.data.them.title}</h3>
              <ul>
                {edge.data.them.cons.map((con: string, i: number) => 
                  <li key={i} className="flex items-start gap-2 mb-2">
                    <IconWrapper tooltip="Disadvantage">
                      <XCircleIcon className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                    </IconWrapper>
                    <span>{con}</span>
                  </li>)}
              </ul>
            </div>
          </div>
        );
      case 'speedometer':
        return (
            <div className="bg-brand-secondary p-8 rounded-lg shadow-lg flex flex-col md:flex-row items-center justify-center gap-12">
                <div className="text-center">
                    <IconWrapper tooltip={`${edge.data.us.label} Performance`}>
                      <GaugeIcon className="w-32 h-32 mx-auto text-brand-cyan" />
                    </IconWrapper>
                    <p className="text-4xl font-bold mt-2">{edge.data.us.value}{edge.data.us.unit}</p>
                    <p className="text-brand-light">{edge.data.us.label}</p>
                </div>
                <div className="text-4xl font-light text-brand-accent">vs.</div>
                 <div className="text-center">
                    <IconWrapper tooltip={`${edge.data.them.label} Performance`}>
                      <GaugeIcon className="w-32 h-32 mx-auto text-brand-light" slow={true} />
                    </IconWrapper>
                    <p className="text-4xl font-bold mt-2">{edge.data.them.value}{edge.data.them.unit}</p>
                    <p className="text-brand-light">{edge.data.them.label}</p>
                </div>
            </div>
        );
      case 'checklist':
        return (
            <div className="bg-brand-secondary p-6 rounded-lg shadow-lg max-w-md mx-auto">
                <ul className="space-y-4">
                    {edge.data.map((item: any, i: number) => (
                        <li key={i} className="flex items-center gap-3">
                            <IconWrapper tooltip={item.checked ? 'Feature Included' : 'Feature Not Included'}>
                              <CheckCircleIcon className={`w-7 h-7 ${item.checked ? 'text-brand-cyan' : 'text-brand-accent'}`}/>
                            </IconWrapper>
                            <span className="text-lg">{item.item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        );
      case 'dual_infographic':
        const maxBarVal = Math.max(...edge.data.bars.datasets.flatMap((d:any) => d.values));
        return (
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="bg-brand-secondary p-6 rounded-lg shadow-lg">
                    {edge.data.bars.datasets.map((dataset: any) => (
                         <div key={dataset.label} className="mb-6">
                             <h4 className="font-bold mb-2">{dataset.label}</h4>
                             <div className="flex gap-4 items-center h-8">
                                 {dataset.values.map((val: number, i: number) => (
                                     <div key={i} className={`rounded ${i === 1 ? 'bg-brand-cyan' : 'bg-brand-light'}`} style={{ width: `${(val / maxBarVal) * 100}%` }}>
                                         <span className="text-sm font-bold text-brand-primary p-1">{val}</span>
                                     </div>
                                 ))}
                             </div>
                         </div>
                    ))}
                </div>
                <div className="space-y-4 text-center">
                    <div className="bg-brand-secondary p-4 rounded-lg"><p className="text-xl font-bold">{edge.data.revisit}</p></div>
                    <div className="bg-brand-secondary p-4 rounded-lg flex items-center justify-center gap-2">
                      <IconWrapper tooltip="Vendor Lock-In">
                        <XCircleIcon className="w-6 h-6 text-red-500"/>
                      </IconWrapper>
                      <p className="text-xl font-bold">{edge.data.lockIn}</p>
                    </div>
                </div>
            </div>
        );
      default:
        return <div className="bg-brand-secondary p-6 rounded-lg"><p>Visualization for '{edge.type}' coming soon.</p></div>;
    }
  };

  return (
    <div className="container mx-auto px-6 py-16 text-center">
      <h2 className="text-4xl font-bold mb-4">{edge.title}</h2>
      <p className="text-brand-light text-lg max-w-3xl mx-auto mb-12">{edge.description}</p>
      <div className="animate-fade-in-up">
        {renderContent()}
      </div>
    </div>
  );
};

export default CompetitiveEdgeDisplay;

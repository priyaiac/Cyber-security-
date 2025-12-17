import React from 'react';
import { FeatureExplanation } from '../types';

interface Props {
  feature: FeatureExplanation;
}

const FeatureCard: React.FC<Props> = ({ feature }) => {
  return (
    <div className="bg-cyber-800 border border-cyber-700 p-6 rounded-lg hover:border-cyber-500 transition-colors duration-300">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-cyber-accent font-mono">{feature.title}</h3>
        {feature.isTechnical && (
          <span className="bg-cyber-900 text-xs px-2 py-1 rounded text-gray-400 border border-cyber-700 uppercase">
            Lexical Feature
          </span>
        )}
      </div>
      <p className="text-gray-300 mb-4 text-sm leading-relaxed">{feature.description}</p>
      <div className="bg-black/30 p-3 rounded border-l-2 border-cyber-500">
        <span className="text-xs text-cyber-400 block mb-1 uppercase tracking-wider">Example</span>
        <code className="text-sm font-mono text-white break-all">{feature.example}</code>
      </div>
    </div>
  );
};

export default FeatureCard;
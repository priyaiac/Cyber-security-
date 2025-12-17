import React, { useEffect, useState } from 'react';
import { generatePythonProject } from '../services/geminiService';

const CodeViewer: React.FC = () => {
  const [code, setCode] = useState<string>("# Initializing Neural Generator...");
  const [loading, setLoading] = useState<boolean>(false);
  const [hasGenerated, setHasGenerated] = useState<boolean>(false);

  const handleGenerate = async () => {
    setLoading(true);
    setCode("# Contacting AI Security Architect...\n# Generating Python Solution...");
    const result = await generatePythonProject();
    setCode(result);
    setLoading(false);
    setHasGenerated(true);
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="flex justify-between items-center bg-cyber-800 p-4 rounded-lg border border-cyber-700">
        <div>
          <h2 className="text-2xl font-bold text-white font-mono">Project Source Code</h2>
          <p className="text-gray-400 text-sm">Generate a complete Python ML Pipeline for detection.</p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={`px-6 py-2 rounded font-bold font-mono transition-all ${
            loading 
              ? 'bg-cyber-700 text-gray-500 cursor-not-allowed' 
              : 'bg-cyber-500 hover:bg-cyber-400 text-black shadow-[0_0_15px_rgba(59,130,246,0.5)]'
          }`}
        >
          {loading ? 'GENERATING...' : hasGenerated ? 'REGENERATE CODE' : 'GENERATE PROJECT'}
        </button>
      </div>

      <div className="relative flex-grow bg-[#0d1117] rounded-lg border border-cyber-700 overflow-hidden font-mono text-sm">
        <div className="absolute top-0 left-0 right-0 bg-cyber-800 border-b border-cyber-700 px-4 py-2 flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-2 text-gray-400 text-xs">phishing_detector.py</span>
        </div>
        <pre className="p-4 pt-12 text-gray-300 h-[600px] overflow-auto whitespace-pre-wrap">
          {code}
        </pre>
      </div>
    </div>
  );
};

export default CodeViewer;
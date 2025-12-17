import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { analyzeUrlSecurity } from '../services/geminiService';
import { AnalysisResult, ChartDataPoint } from '../types';

const COLORS = ['#ef4444', '#10b981']; // Red for Phishing, Green for Safe

const LiveScanner: React.FC = () => {
  const [url, setUrl] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    setAnalyzing(true);
    setResult(null);
    const data = await analyzeUrlSecurity(url);
    setResult(data);
    setAnalyzing(false);
  };

  const chartData: ChartDataPoint[] = result ? [
    { name: 'Phishing Probability', value: result.confidenceScore, fill: COLORS[0] },
    { name: 'Safe Probability', value: 100 - result.confidenceScore, fill: COLORS[1] },
  ] : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      {/* Input Section */}
      <div className="flex flex-col space-y-6">
        <div className="bg-cyber-800 p-6 rounded-lg border border-cyber-700">
          <h2 className="text-2xl font-bold text-white mb-4 font-mono">Live URL Scanner</h2>
          <p className="text-gray-400 mb-6">
            Enter a URL below. The AI will simulate the Machine Learning model's feature extraction and classification process.
          </p>
          <form onSubmit={handleAnalyze} className="relative">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="http://example.com/login"
              className="w-full bg-cyber-900 border border-cyber-600 text-white px-4 py-4 rounded focus:outline-none focus:border-cyber-accent font-mono"
            />
            <button
              type="submit"
              disabled={analyzing}
              className="absolute right-2 top-2 bottom-2 bg-cyber-500 hover:bg-cyber-400 text-black font-bold px-6 rounded transition-colors disabled:opacity-50"
            >
              {analyzing ? 'SCANNING...' : 'SCAN'}
            </button>
          </form>
        </div>

        {result && (
            <div className="bg-cyber-800 p-6 rounded-lg border border-cyber-700 flex-grow flex flex-col">
                 <h3 className="text-lg font-bold text-white mb-4 border-b border-cyber-700 pb-2">Technical Analysis</h3>
                 <p className="text-gray-300 leading-relaxed flex-grow">
                     {result.technicalAnalysis}
                 </p>
            </div>
        )}
      </div>

      {/* Results Section */}
      <div className="bg-cyber-900 p-6 rounded-lg border border-cyber-700 flex flex-col justify-center items-center relative overflow-hidden">
        {!result && !analyzing && (
            <div className="text-center text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p>Ready to analyze lexical features</p>
            </div>
        )}

        {analyzing && (
             <div className="flex flex-col items-center">
                 <div className="w-16 h-16 border-4 border-cyber-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                 <p className="text-cyber-400 font-mono animate-pulse">EXTRACTING FEATURES...</p>
             </div>
        )}

        {result && (
          <div className="w-full h-full flex flex-col items-center animate-fade-in">
            <div className="w-full flex justify-between items-center mb-6">
                <div className={`px-4 py-2 rounded text-black font-bold text-lg ${result.isPhishing ? 'bg-cyber-danger' : 'bg-cyber-success'}`}>
                    {result.isPhishing ? 'MALICIOUS DETECTED' : 'LIKELY SAFE'}
                </div>
                <div className="text-right">
                    <div className="text-gray-400 text-xs uppercase">Confidence</div>
                    <div className="text-2xl font-mono text-white">{result.confidenceScore}%</div>
                </div>
            </div>

            <div className="w-64 h-64 mb-6 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-3xl font-bold text-white">{result.confidenceScore}%</span>
              </div>
            </div>

            <div className="w-full grid grid-cols-2 gap-4">
                <div className="bg-red-900/20 border border-red-900/50 p-3 rounded">
                    <h4 className="text-red-400 text-sm font-bold mb-2 uppercase">Risk Factors</h4>
                    <ul className="text-xs text-red-200 space-y-1">
                        {result.riskFactors.length > 0 ? result.riskFactors.map((f, i) => (
                            <li key={i}>• {f}</li>
                        )) : <li>None detected</li>}
                    </ul>
                </div>
                <div className="bg-green-900/20 border border-green-900/50 p-3 rounded">
                    <h4 className="text-green-400 text-sm font-bold mb-2 uppercase">Safety Indicators</h4>
                    <ul className="text-xs text-green-200 space-y-1">
                        {result.safeFactors.length > 0 ? result.safeFactors.map((f, i) => (
                            <li key={i}>• {f}</li>
                        )) : <li>None detected</li>}
                    </ul>
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveScanner;
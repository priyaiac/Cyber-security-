import React, { useState } from 'react';
import { AppTab } from './types';
import { FEATURES } from './constants';
import FeatureCard from './components/FeatureCard';
import LiveScanner from './components/LiveScanner';
import CodeViewer from './components/CodeViewer';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.LEARN);

  return (
    <div className="min-h-screen bg-cyber-900 text-gray-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-cyber-700 bg-cyber-800/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-cyber-500 rounded-lg flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-mono">
                PhishGuard<span className="text-cyber-500">.AI_Lab</span>
              </span>
            </div>
            
            <nav className="flex space-x-1">
              {[
                { id: AppTab.LEARN, label: 'Theory & Logic' },
                { id: AppTab.CODE, label: 'Code Generator' },
                { id: AppTab.DEMO, label: 'Live Simulation' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-cyber-500 text-black shadow-[0_0_10px_rgba(59,130,246,0.5)]'
                      : 'text-gray-400 hover:text-white hover:bg-cyber-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8 max-w-7xl">
        
        {activeTab === AppTab.LEARN && (
          <div className="space-y-12 animate-fade-in">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <h1 className="text-4xl font-bold text-white tracking-tight">
                Phishing Detection via <span className="text-cyber-accent">Machine Learning</span>
              </h1>
              <p className="text-xl text-gray-400">
                Learn how cybersecurity experts build automated systems to detect malicious websites by analyzing URL patterns (lexical features) without even loading the page content.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {FEATURES.map((feature, idx) => (
                 <FeatureCard key={idx} feature={feature} />
               ))}
            </div>

            <div className="bg-cyber-800 rounded-lg p-8 border border-cyber-700 mt-12">
               <h2 className="text-2xl font-bold text-white mb-6 font-mono">The ML Pipeline</h2>
               <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                  {[
                    { step: 1, title: 'Data Collection', desc: 'Gather verified safe URLs and confirmed phishing URLs.' },
                    { step: 2, title: 'Feature Extraction', desc: 'Convert text URLs into numerical data (length, counts).' },
                    { step: 3, title: 'Model Training', desc: 'Feed data into Random Forest or SVM to learn patterns.' },
                    { step: 4, title: 'Prediction', desc: 'Model outputs probability (0-1) for new, unseen URLs.' }
                  ].map((s) => (
                    <div key={s.step} className="relative group">
                      <div className="absolute inset-0 bg-cyber-500/10 rounded-lg transform group-hover:scale-105 transition-transform duration-300"></div>
                      <div className="relative p-6">
                        <div className="text-cyber-500 font-bold text-4xl mb-2 opacity-20 font-mono">0{s.step}</div>
                        <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                        <p className="text-sm text-gray-400">{s.desc}</p>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        )}

        {activeTab === AppTab.CODE && (
          <div className="h-[calc(100vh-140px)] animate-fade-in">
             <CodeViewer />
          </div>
        )}

        {activeTab === AppTab.DEMO && (
          <div className="h-[calc(100vh-140px)] animate-fade-in">
             <LiveScanner />
          </div>
        )}

      </main>

      <footer className="border-t border-cyber-800 bg-cyber-900 py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>PhishGuard Educational Lab &copy; {new Date().getFullYear()}</p>
          <p className="mt-1">Powered by Google Gemini 2.5 Flash</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
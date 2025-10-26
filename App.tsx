
import React, { useState, useEffect, useCallback } from 'react';
import type { Portfolio, AnalysisResult } from './types';
import { PortfolioSearch } from './components/PortfolioSearch';
import { PortfolioHoldings } from './components/PortfolioHoldings';
import { ScenarioControl } from './components/ScenarioControl';
import { AnalysisResults } from './components/AnalysisResults';
import { ChartBarIcon } from './components/icons';
import { API_BASE_URL } from './constants';

const App: React.FC = () => {
  const [allPortfolios, setAllPortfolios] = useState<Portfolio[]>([]);
  const [selectedPortfolio, setSelectedPortfolio] = useState<Portfolio | null>(null);
  const [scenarioDescription, setScenarioDescription] = useState('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPortfolios = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}portfolios`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setAllPortfolios(data.data);
      } else {
        throw new Error('Failed to fetch portfolios from API.');
      }
    } catch (e) {
      if (e instanceof Error) {
        setError(`Failed to load portfolios: ${e.message}. Please ensure the API server is running at ${API_BASE_URL}.`);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPortfolios();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectPortfolio = (portfolio: Portfolio) => {
    setSelectedPortfolio(portfolio);
    setAnalysisResult(null); // Clear previous results
  };

  const handleRunStressTest = async () => {
    if (!selectedPortfolio || !scenarioDescription.trim()) {
      setError('Please select a portfolio and provide a scenario description.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}stress-test/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
        },
        body: JSON.stringify({
          portfolio_ids: [selectedPortfolio._id],
          scenario_description: scenarioDescription,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }
      
      const data = await response.json();
      if (data.results.success) {
        setAnalysisResult(data);
      } else {
         throw new Error('Analysis failed. The API returned success: false.');
      }
    } catch (e) {
      if (e instanceof Error) {
        setError(`Analysis failed: ${e.message}.`);
      } else {
        setError('An unknown error occurred during analysis.');
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  const isButtonDisabled = !selectedPortfolio || !scenarioDescription.trim() || isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-300 font-sans">
      <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                <div className="flex items-center space-x-3">
                    <ChartBarIcon className="h-8 w-8 text-primary"/>
                    <h1 className="text-xl font-bold text-white">Finance Stress Test Simulation</h1>
                </div>
            </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
                <h2 className="text-lg font-semibold text-white mb-4">1. Select Portfolio</h2>
                <PortfolioSearch 
                    portfolios={allPortfolios} 
                    onSelect={handleSelectPortfolio}
                    selectedPortfolioId={selectedPortfolio?._id || null}
                />
            </div>
            <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
                <h2 className="text-lg font-semibold text-white mb-4">2. Define Scenario</h2>
                <ScenarioControl 
                    scenarioDescription={scenarioDescription}
                    setScenarioDescription={setScenarioDescription}
                />
            </div>
            <div className="sticky top-20">
                <button
                    onClick={handleRunStressTest}
                    disabled={isButtonDisabled}
                    className={`w-full text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center ${
                    isButtonDisabled
                        ? 'bg-gray-600 cursor-not-allowed'
                        : 'bg-primary hover:bg-primary/90'
                    }`}
                >
                    {isLoading ? (
                        <>
                           <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                           </svg>
                           Analyzing...
                        </>
                    ) : 'Run Stress Test'}
                </button>
                {error && <p className="text-red-400 mt-4 text-sm bg-red-500/10 p-3 rounded-md">{error}</p>}
            </div>
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-2">
            {analysisResult ? (
              <AnalysisResults result={analysisResult} />
            ) : selectedPortfolio ? (
              <PortfolioHoldings holdings={selectedPortfolio.holdings} />
            ) : (
                <div className="bg-gray-800 rounded-lg p-6 shadow-lg h-full flex items-center justify-center">
                    <div className="text-center">
                        <p className="text-gray-400">Select a portfolio to view its holdings</p>
                        <p className="text-gray-500 text-sm">or run an analysis to see the results here.</p>
                    </div>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;

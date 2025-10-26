
import React from 'react';
import { PREDEFINED_SCENARIOS } from '../constants';
import { ChevronDownIcon } from './icons';

interface ScenarioControlProps {
  scenarioDescription: string;
  setScenarioDescription: (description: string) => void;
}

export const ScenarioControl: React.FC<ScenarioControlProps> = ({ scenarioDescription, setScenarioDescription }) => {

  const handleScenarioChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const key = e.target.value;
    if (key in PREDEFINED_SCENARIOS) {
      setScenarioDescription(PREDEFINED_SCENARIOS[key]);
    } else {
      setScenarioDescription('');
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="scenario-select" className="block text-sm font-medium text-gray-400 mb-1">Predefined Scenarios</label>
        <div className="relative">
          <select
            id="scenario-select"
            onChange={handleScenarioChange}
            className="w-full appearance-none rounded-md border-0 bg-gray-700 py-2 pl-3 pr-10 text-gray-300 ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
          >
            <option value="">Select a scenario...</option>
            {Object.keys(PREDEFINED_SCENARIOS).map(key => (
              <option key={key} value={key}>{key}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
            <ChevronDownIcon className="h-5 w-5 text-gray-500" />
          </div>
        </div>
      </div>
      <div>
        <label htmlFor="custom-scenario" className="block text-sm font-medium text-gray-400 mb-1">Custom Stress Scenario</label>
        <textarea
          id="custom-scenario"
          rows={5}
          className="block w-full rounded-md border-0 bg-gray-700 py-1.5 text-gray-300 shadow-sm ring-1 ring-inset ring-gray-600 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
          placeholder="Describe a custom scenario..."
          value={scenarioDescription}
          onChange={(e) => setScenarioDescription(e.target.value)}
        />
      </div>
    </div>
  );
};

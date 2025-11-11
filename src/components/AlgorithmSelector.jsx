import React from 'react';
import { Settings } from 'lucide-react';

function AlgorithmSelector({ algorithm, setAlgorithm, quantum, setQuantum }) {
  const algorithms = [
    { value: 'FCFS', label: 'First Come First Serve', description: 'Non-preemptive' },
    { value: 'SJF', label: 'Shortest Job First', description: 'Non-preemptive' },
    { value: 'RR', label: 'Round Robin', description: 'Preemptive' },
    { value: 'PRIORITY', label: 'Priority Scheduling', description: 'Non-preemptive' },
  ];

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <Settings className="w-6 h-6 text-white" />
        <h2 className="text-2xl font-bold text-white">Algorithm</h2>
      </div>

      <div className="space-y-3">
        {algorithms.map((algo) => (
          <div
            key={algo.value}
            onClick={() => setAlgorithm(algo.value)}
            className={`p-4 rounded-lg cursor-pointer transition-all ${
              algorithm === algo.value
                ? 'bg-blue-500 shadow-lg scale-105'
                : 'bg-white/20 hover:bg-white/30'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-semibold">{algo.label}</div>
                <div className="text-white/70 text-sm">{algo.description}</div>
              </div>
              {algorithm === algo.value && (
                <div className="w-4 h-4 bg-white rounded-full"></div>
              )}
            </div>
          </div>
        ))}
      </div>

      {algorithm === 'RR' && (
        <div className="mt-4">
          <label className="block text-white/90 text-sm font-medium mb-2">
            Time Quantum
          </label>
          <input
            type="number"
            value={quantum}
            onChange={(e) => setQuantum(parseInt(e.target.value) || 1)}
            className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
            min="1"
          />
        </div>
      )}
    </div>
  );
}

export default AlgorithmSelector;

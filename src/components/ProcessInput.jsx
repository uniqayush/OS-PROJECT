import React, { useState } from 'react';
import { Plus, Trash2, RefreshCw } from 'lucide-react';

function ProcessInput({ processes, setProcesses }) {
  const [pid, setPid] = useState(1);
  const [arrivalTime, setArrivalTime] = useState(0);
  const [burstTime, setBurstTime] = useState(1);
  const [priority, setPriority] = useState(1);

  const addProcess = () => {
    if (burstTime <= 0) {
      alert('Burst time must be greater than 0');
      return;
    }

    const newProcess = {
      pid,
      arrivalTime: parseInt(arrivalTime),
      burstTime: parseInt(burstTime),
      priority: parseInt(priority)
    };

    setProcesses([...processes, newProcess]);
    setPid(pid + 1);
    setArrivalTime(0);
    setBurstTime(1);
    setPriority(1);
  };

  const removeProcess = (index) => {
    setProcesses(processes.filter((_, i) => i !== index));
  };

  const clearAll = () => {
    setProcesses([]);
    setPid(1);
  };

  const addSampleProcesses = () => {
    const samples = [
      { pid: 1, arrivalTime: 0, burstTime: 5, priority: 2 },
      { pid: 2, arrivalTime: 1, burstTime: 3, priority: 1 },
      { pid: 3, arrivalTime: 2, burstTime: 8, priority: 3 },
      { pid: 4, arrivalTime: 3, burstTime: 6, priority: 2 },
    ];
    setProcesses(samples);
    setPid(5);
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-4">Process Input</h2>
      
      {/* Input Form */}
      <div className="space-y-3 mb-4">
        <div>
          <label className="block text-white/90 text-sm font-medium mb-1">
            Process ID
          </label>
          <input
            type="number"
            value={pid}
            onChange={(e) => setPid(parseInt(e.target.value) || 1)}
            className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
            min="1"
          />
        </div>

        <div>
          <label className="block text-white/90 text-sm font-medium mb-1">
            Arrival Time
          </label>
          <input
            type="number"
            value={arrivalTime}
            onChange={(e) => setArrivalTime(parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
            min="0"
          />
        </div>

        <div>
          <label className="block text-white/90 text-sm font-medium mb-1">
            Burst Time
          </label>
          <input
            type="number"
            value={burstTime}
            onChange={(e) => setBurstTime(parseInt(e.target.value) || 1)}
            className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
            min="1"
          />
        </div>

        <div>
          <label className="block text-white/90 text-sm font-medium mb-1">
            Priority (lower = higher priority)
          </label>
          <input
            type="number"
            value={priority}
            onChange={(e) => setPriority(parseInt(e.target.value) || 1)}
            className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
            min="1"
          />
        </div>

        <button
          onClick={addProcess}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Process
        </button>
      </div>

      {/* Process List */}
      {processes.length > 0 && (
        <div className="space-y-2 mb-4">
          <h3 className="text-white font-semibold mb-2">Added Processes:</h3>
          <div className="max-h-48 overflow-y-auto scrollbar-hide space-y-2">
            {processes.map((process, index) => (
              <div
                key={index}
                className="bg-white/20 rounded-lg p-3 flex items-center justify-between"
              >
                <div className="text-white text-sm">
                  <span className="font-semibold">P{process.pid}</span> | 
                  AT: {process.arrivalTime} | 
                  BT: {process.burstTime} | 
                  Priority: {process.priority}
                </div>
                <button
                  onClick={() => removeProcess(index)}
                  className="text-red-300 hover:text-red-100 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button
          onClick={addSampleProcesses}
          className="flex-1 bg-purple-500 hover:bg-purple-600 text-white py-2 px-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors text-sm"
        >
          <RefreshCw className="w-4 h-4" />
          Sample Data
        </button>
        <button
          onClick={clearAll}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors text-sm"
        >
          <Trash2 className="w-4 h-4" />
          Clear All
        </button>
      </div>
    </div>
  );
}

export default ProcessInput;

import React, { useState, useRef } from 'react';
import { MousePointer2, Info, Trash2, Play } from 'lucide-react';

function InteractiveCanvas({ processes, setProcesses, onRunScheduler }) {
  const [isAddMode, setIsAddMode] = useState(true);
  const [selectedProcess, setSelectedProcess] = useState(null);
  const [showInfo, setShowInfo] = useState(true);
  const canvasRef = useRef(null);

  // Visual settings
  const PROCESS_WIDTH = 80;
  const PROCESS_HEIGHT = 60;
  const TIMELINE_HEIGHT = 50;
  const CANVAS_PADDING = 20;

  const handleCanvasClick = (e) => {
    if (!isAddMode) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Don't add if clicking on timeline area
    if (y < TIMELINE_HEIGHT) return;

    // Calculate arrival time based on x position
    const arrivalTime = Math.floor((x - CANVAS_PADDING) / 60);
    
    // Create new process
    const newPid = processes.length > 0 ? Math.max(...processes.map(p => p.pid)) + 1 : 1;
    const newProcess = {
      pid: newPid,
      arrivalTime: Math.max(0, arrivalTime),
      burstTime: 3, // Default burst time
      priority: 1,
      x: x,
      y: y
    };

    setProcesses([...processes, newProcess]);
  };

  const handleProcessClick = (e, index) => {
    e.stopPropagation();
    setSelectedProcess(index);
  };

  const removeProcess = (index) => {
    setProcesses(processes.filter((_, i) => i !== index));
    setSelectedProcess(null);
  };

  const updateProcess = (index, field, value) => {
    const updated = [...processes];
    const parsedValue = parseInt(value);
    
    // Allow 0 for arrivalTime, but default to 1 for burstTime and priority
    if (field === 'arrivalTime') {
      updated[index][field] = isNaN(parsedValue) ? 0 : Math.max(0, parsedValue);
    } else {
      updated[index][field] = isNaN(parsedValue) || parsedValue <= 0 ? 1 : parsedValue;
    }
    
    setProcesses(updated);
  };

  const clearAll = () => {
    setProcesses([]);
    setSelectedProcess(null);
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-white">Interactive Process Canvas</h2>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="text-white/70 hover:text-white transition-colors"
        >
          <Info className="w-5 h-5" />
        </button>
      </div>

      {/* Info Panel */}
      {showInfo && (
        <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg p-4 mb-4">
          <p className="text-white/90 text-sm">
            <strong>Click anywhere</strong> on the canvas below to add a process. 
            The horizontal position determines the <strong>arrival time</strong>. 
            Click on a process to edit its properties.
          </p>
        </div>
      )}

      {/* Control Buttons */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setIsAddMode(!isAddMode)}
          className={`flex-1 py-2 px-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-all ${
            isAddMode 
              ? 'bg-green-500 hover:bg-green-600 text-white' 
              : 'bg-white/20 hover:bg-white/30 text-white/70'
          }`}
        >
          <MousePointer2 className="w-4 h-4" />
          {isAddMode ? 'Add Mode: ON' : 'Add Mode: OFF'}
        </button>
        <button
          onClick={clearAll}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          Clear
        </button>
        <button
          onClick={onRunScheduler}
          disabled={processes.length === 0}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg font-medium flex items-center gap-2 transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Play className="w-4 h-4" />
          Run
        </button>
      </div>

      {/* Interactive Canvas */}
      <div
        ref={canvasRef}
        onClick={handleCanvasClick}
        className={`relative bg-gradient-to-br from-indigo-900/30 to-purple-900/30 rounded-lg border-2 border-white/20 overflow-hidden ${
          isAddMode ? 'cursor-crosshair' : 'cursor-default'
        }`}
        style={{ height: '400px' }}
      >
        {/* Timeline */}
        <div className="absolute top-0 left-0 right-0 h-12 bg-black/20 border-b border-white/20 flex items-center px-4">
          <div className="flex items-center gap-8 text-white/70 text-xs">
            {[0, 5, 10, 15, 20, 25, 30].map((time) => (
              <div key={time} className="flex flex-col items-center" style={{ marginLeft: time === 0 ? 0 : '240px' }}>
                <div className="w-px h-2 bg-white/40 mb-1"></div>
                <span>t={time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Grid Lines */}
        <svg className="absolute inset-0 pointer-events-none" style={{ top: TIMELINE_HEIGHT }}>
          {[...Array(20)].map((_, i) => (
            <line
              key={i}
              x1={CANVAS_PADDING + i * 60}
              y1="0"
              x2={CANVAS_PADDING + i * 60}
              y2="400"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
              strokeDasharray="4,4"
            />
          ))}
        </svg>

        {/* Processes */}
        {processes.map((process, index) => (
          <div
            key={index}
            onClick={(e) => handleProcessClick(e, index)}
            className={`absolute rounded-lg shadow-lg transition-all cursor-pointer ${
              selectedProcess === index
                ? 'ring-4 ring-yellow-400 scale-110 z-10'
                : 'hover:scale-105'
            }`}
            style={{
              left: `${CANVAS_PADDING + process.arrivalTime * 60}px`,
              top: `${process.y || TIMELINE_HEIGHT + 80}px`,
              width: `${PROCESS_WIDTH}px`,
              height: `${PROCESS_HEIGHT}px`,
              background: `linear-gradient(135deg, ${getProcessColor(index)})`,
            }}
          >
            <div className="h-full flex flex-col items-center justify-center text-white text-xs font-semibold p-2">
              <div className="text-lg font-bold">P{process.pid}</div>
              <div className="text-[10px] opacity-90">AT: {process.arrivalTime}</div>
              <div className="text-[10px] opacity-90">BT: {process.burstTime}</div>
            </div>
          </div>
        ))}

        {/* Empty State */}
        {processes.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white/50">
              <MousePointer2 className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">Click anywhere to add a process</p>
              <p className="text-sm mt-2">Position determines arrival time</p>
            </div>
          </div>
        )}
      </div>

      {/* Process Editor */}
      {selectedProcess !== null && processes[selectedProcess] && (
        <div className="mt-4 bg-white/20 rounded-lg p-4 border border-white/30">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-semibold">
              Edit Process P{processes[selectedProcess].pid}
            </h3>
            <button
              onClick={() => removeProcess(selectedProcess)}
              className="text-red-300 hover:text-red-100 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-white/90 text-xs font-medium mb-1">
                Arrival Time
              </label>
              <input
                type="number"
                value={processes[selectedProcess].arrivalTime}
                onChange={(e) => updateProcess(selectedProcess, 'arrivalTime', e.target.value)}
                className="w-full px-2 py-1 bg-white/20 border border-white/30 rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                min="0"
              />
            </div>
            <div>
              <label className="block text-white/90 text-xs font-medium mb-1">
                Burst Time
              </label>
              <input
                type="number"
                value={processes[selectedProcess].burstTime}
                onChange={(e) => updateProcess(selectedProcess, 'burstTime', e.target.value)}
                className="w-full px-2 py-1 bg-white/20 border border-white/30 rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                min="1"
              />
            </div>
            <div>
              <label className="block text-white/90 text-xs font-medium mb-1">
                Priority
              </label>
              <input
                type="number"
                value={processes[selectedProcess].priority}
                onChange={(e) => updateProcess(selectedProcess, 'priority', e.target.value)}
                className="w-full px-2 py-1 bg-white/20 border border-white/30 rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                min="1"
              />
            </div>
          </div>
        </div>
      )}

      {/* Process Summary */}
      {processes.length > 0 && (
        <div className="mt-4 text-white/80 text-sm">
          <strong>{processes.length}</strong> process{processes.length !== 1 ? 'es' : ''} added
        </div>
      )}
    </div>
  );
}

// Helper function to generate colors for processes
function getProcessColor(index) {
  const colors = [
    '#3b82f6, #2563eb', // blue
    '#10b981, #059669', // green
    '#f59e0b, #d97706', // amber
    '#ef4444, #dc2626', // red
    '#8b5cf6, #7c3aed', // violet
    '#ec4899, #db2777', // pink
    '#06b6d4, #0891b2', // cyan
    '#f97316, #ea580c', // orange
  ];
  return colors[index % colors.length];
}

export default InteractiveCanvas;

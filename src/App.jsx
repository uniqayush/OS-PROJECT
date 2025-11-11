import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import ProcessInput from './components/ProcessInput';
import InteractiveCanvas from './components/InteractiveCanvas';
import AlgorithmSelector from './components/AlgorithmSelector';
import GanttChart from './components/GanttChart';
import MetricsDisplay from './components/MetricsDisplay';
import ProcessTable from './components/ProcessTable';
import { Cpu, Github, Layout, FormInput, Home } from 'lucide-react';

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [processes, setProcesses] = useState([]);
  const [algorithm, setAlgorithm] = useState('FCFS');
  const [quantum, setQuantum] = useState(2);
  const [results, setResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [inputMode, setInputMode] = useState('canvas'); // 'form' or 'canvas'

  const runScheduler = async () => {
    if (processes.length === 0) {
      alert('Please add at least one process');
      return;
    }

    setIsCalculating(true);
    
    try {
      // Simulate C++ backend call
      // In production, this would call the actual C++ executable
      const result = simulateScheduler(processes, algorithm, quantum);
      setResults(result);
    } catch (error) {
      console.error('Error running scheduler:', error);
      alert(`Error running scheduler:\n${error.message}\n\nPlease check your inputs and try again.`);
    } finally {
      setIsCalculating(false);
    }
  };

  const simulateScheduler = (procs, algo, q) => {
    // This simulates the C++ backend logic in JavaScript
    // In production, you would execute the C++ binary and parse its output
    
    // Validate inputs
    if (!procs || procs.length === 0) {
      throw new Error('No processes provided');
    }
    
    // Validate burst times
    for (const p of procs) {
      if (!p.burstTime || p.burstTime <= 0) {
        throw new Error(`Process P${p.pid} has invalid burst time: ${p.burstTime}`);
      }
      if (p.arrivalTime < 0) {
        throw new Error(`Process P${p.pid} has invalid arrival time: ${p.arrivalTime}`);
      }
    }
    
    const processesCopy = procs.map(p => ({
      ...p,
      remainingTime: p.burstTime,
      completionTime: 0,
      turnaroundTime: 0,
      waitingTime: 0,
      responseTime: -1,
      startTime: -1,
      started: false
    }));

    let ganttChart = [];
    let currentTime = 0;
    const MAX_TIME = 10000; // Safety limit to prevent infinite loops

    switch (algo) {
      case 'FCFS':
        processesCopy.sort((a, b) => a.arrivalTime - b.arrivalTime);
        processesCopy.forEach(p => {
          if (currentTime < p.arrivalTime) {
            currentTime = p.arrivalTime;
          }
          p.startTime = currentTime;
          p.responseTime = p.startTime - p.arrivalTime;
          p.completionTime = currentTime + p.burstTime;
          p.turnaroundTime = p.completionTime - p.arrivalTime;
          p.waitingTime = p.turnaroundTime - p.burstTime;
          ganttChart.push({ pid: p.pid, startTime: currentTime, endTime: p.completionTime });
          currentTime = p.completionTime;
        });
        break;

      case 'SJF': {
        const completed = new Array(processesCopy.length).fill(false);
        let completedCount = 0;
        let iterations = 0;
        
        while (completedCount < processesCopy.length && currentTime < MAX_TIME) {
          iterations++;
          if (iterations > MAX_TIME) {
            throw new Error('SJF algorithm exceeded maximum iterations');
          }
          
          let idx = -1;
          let minBurst = Infinity;
          
          for (let i = 0; i < processesCopy.length; i++) {
            if (!completed[i] && processesCopy[i].arrivalTime <= currentTime) {
              if (processesCopy[i].burstTime < minBurst) {
                minBurst = processesCopy[i].burstTime;
                idx = i;
              }
            }
          }
          
          if (idx === -1) {
            // No process available, jump to next arrival
            const nextArrival = Math.min(
              ...processesCopy
                .filter((p, i) => !completed[i] && p.arrivalTime > currentTime)
                .map(p => p.arrivalTime)
            );
            if (nextArrival === Infinity) break;
            currentTime = nextArrival;
            continue;
          }
          
          const p = processesCopy[idx];
          p.startTime = currentTime;
          p.responseTime = p.startTime - p.arrivalTime;
          p.completionTime = currentTime + p.burstTime;
          p.turnaroundTime = p.completionTime - p.arrivalTime;
          p.waitingTime = p.turnaroundTime - p.burstTime;
          ganttChart.push({ pid: p.pid, startTime: currentTime, endTime: p.completionTime });
          currentTime = p.completionTime;
          completed[idx] = true;
          completedCount++;
        }
        break;
      }

      case 'RR': {
        if (!q || q <= 0) {
          throw new Error('Time quantum must be greater than 0');
        }
        
        processesCopy.sort((a, b) => a.arrivalTime - b.arrivalTime);
        const queue = [];
        const rrCompleted = new Array(processesCopy.length).fill(false);
        let idx = 0;
        let completedCount = 0;
        let iterations = 0;

        // Start at the first process arrival time if needed
        if (processesCopy.length > 0 && currentTime < processesCopy[0].arrivalTime) {
          currentTime = processesCopy[0].arrivalTime;
        }

        // Add initial processes that have arrived
        while (idx < processesCopy.length && processesCopy[idx].arrivalTime <= currentTime) {
          queue.push(idx);
          idx++;
        }

        while (completedCount < processesCopy.length && currentTime < MAX_TIME) {
          iterations++;
          if (iterations > MAX_TIME) {
            throw new Error('Round Robin algorithm exceeded maximum iterations');
          }
          
          if (queue.length === 0) {
            // Jump to next arrival time
            if (idx < processesCopy.length) {
              currentTime = processesCopy[idx].arrivalTime;
              queue.push(idx);
              idx++;
            } else {
              break;
            }
            continue;
          }

          const i = queue.shift();
          const p = processesCopy[i];

          // Skip if already completed
          if (rrCompleted[i]) {
            continue;
          }

          if (!p.started) {
            p.startTime = currentTime;
            p.responseTime = currentTime - p.arrivalTime;
            p.started = true;
          }

          const execTime = Math.min(q, p.remainingTime);
          ganttChart.push({ pid: p.pid, startTime: currentTime, endTime: currentTime + execTime });
          
          currentTime += execTime;
          p.remainingTime -= execTime;

          // Add newly arrived processes to the back of the queue
          while (idx < processesCopy.length && processesCopy[idx].arrivalTime <= currentTime) {
            queue.push(idx);
            idx++;
          }

          if (p.remainingTime === 0) {
            p.completionTime = currentTime;
            p.turnaroundTime = p.completionTime - p.arrivalTime;
            p.waitingTime = p.turnaroundTime - p.burstTime;
            rrCompleted[i] = true;
            completedCount++;
          } else {
            // Process not finished, add back to queue
            queue.push(i);
          }
        }
        break;
      }

      case 'PRIORITY': {
        const priorityCompleted = new Array(processesCopy.length).fill(false);
        let completedCount = 0;
        let iterations = 0;
        
        while (completedCount < processesCopy.length && currentTime < MAX_TIME) {
          iterations++;
          if (iterations > MAX_TIME) {
            throw new Error('Priority algorithm exceeded maximum iterations');
          }
          
          let idx = -1;
          let highestPriority = Infinity;
          
          for (let i = 0; i < processesCopy.length; i++) {
            if (!priorityCompleted[i] && processesCopy[i].arrivalTime <= currentTime) {
              if (processesCopy[i].priority < highestPriority) {
                highestPriority = processesCopy[i].priority;
                idx = i;
              }
            }
          }
          
          if (idx === -1) {
            // No process available, jump to next arrival
            const nextArrival = Math.min(
              ...processesCopy
                .filter((p, i) => !priorityCompleted[i] && p.arrivalTime > currentTime)
                .map(p => p.arrivalTime)
            );
            if (nextArrival === Infinity) break;
            currentTime = nextArrival;
            continue;
          }
          
          const p = processesCopy[idx];
          p.startTime = currentTime;
          p.responseTime = p.startTime - p.arrivalTime;
          p.completionTime = currentTime + p.burstTime;
          p.turnaroundTime = p.completionTime - p.arrivalTime;
          p.waitingTime = p.turnaroundTime - p.burstTime;
          ganttChart.push({ pid: p.pid, startTime: currentTime, endTime: p.completionTime });
          currentTime = p.completionTime;
          priorityCompleted[idx] = true;
          completedCount++;
        }
        break;
      }

      default:
        throw new Error(`Unknown algorithm: ${algo}`);
    }

    const n = processesCopy.length;
    const totalWT = processesCopy.reduce((sum, p) => sum + p.waitingTime, 0);
    const totalTAT = processesCopy.reduce((sum, p) => sum + p.turnaroundTime, 0);
    const totalRT = processesCopy.reduce((sum, p) => sum + p.responseTime, 0);
    const maxCompletionTime = Math.max(...processesCopy.map(p => p.completionTime));
    const totalBurstTime = processesCopy.reduce((sum, p) => sum + p.burstTime, 0);

    return {
      processes: processesCopy,
      ganttChart,
      metrics: {
        avgWaitingTime: (totalWT / n).toFixed(2),
        avgTurnaroundTime: (totalTAT / n).toFixed(2),
        avgResponseTime: (totalRT / n).toFixed(2),
        cpuUtilization: ((totalBurstTime * 100) / maxCompletionTime).toFixed(2),
        throughput: (n / maxCompletionTime).toFixed(4)
      }
    };
  };

  // Show landing page if enabled
  if (showLanding) {
    return <LandingPage onGetStarted={() => setShowLanding(false)} />;
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Cpu className="w-12 h-12 text-white" />
            <h1 className="text-5xl font-bold text-white">
              CPU Scheduler Visualizer
            </h1>
            <button
              onClick={() => setShowLanding(true)}
              className="ml-4 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              title="Back to Home"
            >
              <Home className="w-6 h-6 text-white" />
            </button>
          </div>
          <p className="text-white/90 text-lg">
            Visualize and compare different CPU scheduling algorithms
          </p>
        </div>

        {/* Input Mode Toggle */}
        <div className="flex justify-center mb-6">
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-1 flex gap-1">
            <button
              onClick={() => setInputMode('canvas')}
              className={`px-6 py-2 rounded-md font-medium flex items-center gap-2 transition-all ${
                inputMode === 'canvas'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Layout className="w-4 h-4" />
              Interactive Canvas
            </button>
            <button
              onClick={() => setInputMode('form')}
              className={`px-6 py-2 rounded-md font-medium flex items-center gap-2 transition-all ${
                inputMode === 'form'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <FormInput className="w-4 h-4" />
              Form Input
            </button>
          </div>
        </div>

        {/* Main Content */}
        {inputMode === 'canvas' ? (
          /* Canvas Mode - Full Width */
          <div className="space-y-6 mb-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-1">
                <AlgorithmSelector
                  algorithm={algorithm}
                  setAlgorithm={setAlgorithm}
                  quantum={quantum}
                  setQuantum={setQuantum}
                />
              </div>
              <div className="lg:col-span-3">
                <InteractiveCanvas
                  processes={processes}
                  setProcesses={setProcesses}
                  onRunScheduler={runScheduler}
                />
              </div>
            </div>
            {results && (
              <div className="space-y-6">
                <GanttChart ganttChart={results.ganttChart} />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <MetricsDisplay metrics={results.metrics} algorithm={algorithm} />
                  <ProcessTable processes={results.processes} />
                </div>
              </div>
            )}
            {!results && (
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-12 text-center">
                <Cpu className="w-24 h-24 text-white/50 mx-auto mb-4" />
                <p className="text-white/70 text-xl">
                  Add processes on the canvas and run the scheduler to see results
                </p>
              </div>
            )}
          </div>
        ) : (
          /* Form Mode - Original Layout */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Left Panel - Input */}
            <div className="lg:col-span-1 space-y-6">
              <AlgorithmSelector
                algorithm={algorithm}
                setAlgorithm={setAlgorithm}
                quantum={quantum}
                setQuantum={setQuantum}
              />
              <ProcessInput processes={processes} setProcesses={setProcesses} />
              <button
                onClick={runScheduler}
                disabled={isCalculating || processes.length === 0}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-6 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isCalculating ? 'Calculating...' : 'Run Scheduler'}
              </button>
            </div>

            {/* Right Panel - Results */}
            <div className="lg:col-span-2 space-y-6">
              {results && (
                <>
                  <GanttChart ganttChart={results.ganttChart} />
                  <MetricsDisplay metrics={results.metrics} algorithm={algorithm} />
                  <ProcessTable processes={results.processes} />
                </>
              )}
              {!results && (
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-12 text-center">
                  <Cpu className="w-24 h-24 text-white/50 mx-auto mb-4" />
                  <p className="text-white/70 text-xl">
                    Add processes and run the scheduler to see results
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center text-white/70 mt-8">
          <p className="flex items-center justify-center gap-2">
            <Github className="w-5 h-5" />
            Built with React + C++ | OS Project
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;

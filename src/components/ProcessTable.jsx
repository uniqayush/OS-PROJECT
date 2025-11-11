import React from 'react';
import { Table } from 'lucide-react';

function ProcessTable({ processes }) {
  if (!processes || processes.length === 0) {
    return null;
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <Table className="w-6 h-6 text-white" />
        <h2 className="text-2xl font-bold text-white">Process Details</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-white">
          <thead>
            <tr className="bg-white/20">
              <th className="px-4 py-3 text-left font-semibold">PID</th>
              <th className="px-4 py-3 text-left font-semibold">Arrival</th>
              <th className="px-4 py-3 text-left font-semibold">Burst</th>
              <th className="px-4 py-3 text-left font-semibold">Priority</th>
              <th className="px-4 py-3 text-left font-semibold">Completion</th>
              <th className="px-4 py-3 text-left font-semibold">Turnaround</th>
              <th className="px-4 py-3 text-left font-semibold">Waiting</th>
              <th className="px-4 py-3 text-left font-semibold">Response</th>
            </tr>
          </thead>
          <tbody>
            {processes.map((process, index) => (
              <tr
                key={index}
                className="border-b border-white/10 hover:bg-white/10 transition-colors"
              >
                <td className="px-4 py-3 font-semibold">P{process.pid}</td>
                <td className="px-4 py-3">{process.arrivalTime}</td>
                <td className="px-4 py-3">{process.burstTime}</td>
                <td className="px-4 py-3">{process.priority}</td>
                <td className="px-4 py-3">{process.completionTime}</td>
                <td className="px-4 py-3">{process.turnaroundTime}</td>
                <td className="px-4 py-3">{process.waitingTime}</td>
                <td className="px-4 py-3">{process.responseTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/5 rounded-lg p-3">
          <div className="text-white/70 text-xs mb-1">Total Processes</div>
          <div className="text-white text-xl font-bold">{processes.length}</div>
        </div>
        <div className="bg-white/5 rounded-lg p-3">
          <div className="text-white/70 text-xs mb-1">Total Burst Time</div>
          <div className="text-white text-xl font-bold">
            {processes.reduce((sum, p) => sum + p.burstTime, 0)} ms
          </div>
        </div>
        <div className="bg-white/5 rounded-lg p-3">
          <div className="text-white/70 text-xs mb-1">Max Completion</div>
          <div className="text-white text-xl font-bold">
            {Math.max(...processes.map(p => p.completionTime))} ms
          </div>
        </div>
        <div className="bg-white/5 rounded-lg p-3">
          <div className="text-white/70 text-xs mb-1">Min Waiting</div>
          <div className="text-white text-xl font-bold">
            {Math.min(...processes.map(p => p.waitingTime))} ms
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProcessTable;
